'use client';

// Página principal de Amazon AI Finder
import { useState, useCallback } from 'react';
import { ShoppingCart, Zap, Clock, ExternalLink } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import ProductGrid from '@/components/ProductGrid';
import AIRecommendation from '@/components/AIRecommendation';
import PriceFilter from '@/components/PriceFilter';
import LoadingSpinner from '@/components/LoadingSpinner';
import {
  Product,
  AIRecommendationResponse,
  SearchFilters,
  LightningDeal,
} from '@/types';
import { getTimeRemaining } from '@/lib/coupons';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [aiRecommendation, setAiRecommendation] = useState<AIRecommendationResponse | null>(null);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [currentQuery, setCurrentQuery] = useState('');
  const [optimizedQuery, setOptimizedQuery] = useState('');
  const [isMockData, setIsMockData] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lightningDeals, setLightningDeals] = useState<LightningDeal[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Cargar ofertas del día al inicio
  const loadLightningDeals = useCallback(async () => {
    try {
      const res = await fetch('/api/coupons');
      if (res.ok) {
        const data = await res.json();
        setLightningDeals(data.lightningDeals || []);
      }
    } catch {
      // Silenciar error de cupones
    }
  }, []);

  // Ejecutar búsqueda
  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) return;

      setIsLoading(true);
      setError(null);
      setCurrentQuery(query);
      setHasSearched(true);

      // Cargar deals si no se han cargado
      if (lightningDeals.length === 0) {
        loadLightningDeals();
      }

      try {
        // Paso 1: Buscar productos
        const searchRes = await fetch('/api/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, filters, language: 'es' }),
        });

        if (!searchRes.ok) {
          throw new Error('Error en la búsqueda de productos');
        }

        const searchData = await searchRes.json();

        if (searchData.error && searchData.products.length === 0) {
          throw new Error(searchData.error);
        }

        setProducts(searchData.products);
        setOptimizedQuery(searchData.optimizedQuery || query);
        setIsMockData(searchData.isMockData);

        // Paso 2: Generar recomendación IA (en paralelo después de tener productos)
        if (searchData.products.length > 0) {
          const recRes = await fetch('/api/ai-recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              products: searchData.products,
              originalQuery: query,
              language: 'es',
            }),
          });

          if (recRes.ok) {
            const recData = await recRes.json();
            setAiRecommendation(recData);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error inesperado. Por favor intenta de nuevo.');
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    },
    [filters, lightningDeals.length, loadLightningDeals]
  );

  // Re-buscar cuando cambian los filtros (si ya hay una búsqueda activa)
  const handleFiltersChange = useCallback(
    (newFilters: SearchFilters) => {
      setFilters(newFilters);
      if (currentQuery) {
        // Pequeño delay para que el estado se actualice
        setTimeout(() => handleSearch(currentQuery), 50);
      }
    },
    [currentQuery, handleSearch]
  );

  return (
    <div className="min-h-screen bg-amazon-dark">
      {/* Header */}
      <header className="bg-amazon-navy border-b border-amazon-light sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-amazon-orange">
              <ShoppingCart className="w-5 h-5 text-black" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">
                Amazon <span className="text-amazon-orange">AI</span> Finder
              </h1>
              <p className="text-xs text-gray-400">Powered by GPT-4o</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400">
            <Zap className="w-3.5 h-3.5 text-amazon-orange" />
            <span>Top 5 Best Sellers con IA</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        {/* Hero section */}
        {!hasSearched && (
          <section className="text-center space-y-4 py-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amazon-orange/10 border border-amazon-orange/30 rounded-full text-amazon-orange text-sm font-medium">
              <Zap className="w-4 h-4" />
              Búsqueda inteligente con IA
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Encuentra los mejores<br />
              <span className="text-gradient">productos en Amazon</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Describe lo que buscas en español o inglés. La IA analiza miles de productos
              y te muestra las 5 mejores opciones con los mejores precios y códigos de descuento.
            </p>
          </section>
        )}

        {/* Barra de búsqueda */}
        <section>
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </section>

        {/* Filtros */}
        {hasSearched && (
          <section>
            <PriceFilter filters={filters} onFiltersChange={handleFiltersChange} />
          </section>
        )}

        {/* Estado de carga */}
        {isLoading && (
          <LoadingSpinner message={`Buscando "${currentQuery}"...`} />
        )}

        {/* Error */}
        {error && !isLoading && (
          <div className="flex items-center gap-3 p-4 bg-red-900/20 border border-red-700/40 rounded-xl text-red-400">
            <span className="text-xl">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {/* Resultados */}
        {!isLoading && products.length > 0 && (
          <>
            <section>
              <ProductGrid
                products={products}
                recommendedProductId={aiRecommendation?.bestProductId}
                optimizedQuery={optimizedQuery}
                isMockData={isMockData}
              />
            </section>

            {/* Recomendación IA */}
            {aiRecommendation && (
              <section>
                <AIRecommendation recommendation={aiRecommendation} />
              </section>
            )}
          </>
        )}

        {/* Ofertas del día */}
        {lightningDeals.length > 0 && !isLoading && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-400" />
              <h2 className="text-xl font-bold text-white">⚡ Ofertas del Día</h2>
              <span className="text-xs text-gray-500">Lightning Deals</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lightningDeals.map((deal) => (
                <div
                  key={deal.productId}
                  className="flex gap-4 p-4 bg-amazon-navy border border-red-900/30 rounded-xl hover:border-red-500/40 transition-all duration-200"
                >
                  <div className="text-4xl flex-shrink-0 flex items-center">🏷️</div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <p className="text-sm text-white font-medium line-clamp-2">
                      {deal.title}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">
                        ${deal.dealPrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        ${deal.originalPrice.toFixed(2)}
                      </span>
                      <span className="px-1.5 py-0.5 bg-red-600/80 text-white text-xs font-bold rounded">
                        -{deal.discountPercentage}%
                      </span>
                    </div>
                    {/* Barra de progreso */}
                    <div className="space-y-1">
                      <div className="w-full bg-gray-800 rounded-full h-1.5">
                        <div
                          className="bg-red-500 h-1.5 rounded-full"
                          style={{ width: `${deal.claimedPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{deal.claimedPercentage}% reclamado</span>
                        <span className="text-red-400">{getTimeRemaining(deal.endsAt)}</span>
                      </div>
                    </div>
                    <a
                      href={deal.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-amazon-orange hover:text-amazon-yellow transition-colors"
                    >
                      Ver oferta <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Estado inicial vacío */}
        {!hasSearched && !isLoading && (
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            {[
              { icon: '🏆', label: 'Top 5 Best Sellers' },
              { icon: '🏷️', label: 'Cupones activos' },
              { icon: '🤖', label: 'IA personalizada' },
              { icon: '⚡', label: 'Resultados en segundos' },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex flex-col items-center gap-2 p-4 bg-amazon-navy/50 border border-amazon-light/30 rounded-xl text-center"
              >
                <span className="text-2xl">{feature.icon}</span>
                <span className="text-xs text-gray-400 font-medium">{feature.label}</span>
              </div>
            ))}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-amazon-light">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>
            © 2024 Amazon AI Finder — No afiliado con Amazon.com, Inc.
          </p>
          <p>
            Powered by{' '}
            <span className="text-amazon-orange">OpenAI GPT-4o</span> &{' '}
            <span className="text-amazon-orange">Next.js 14</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
