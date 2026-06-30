'use client';

// Componente: Grid de 5 productos
import { Product } from '@/types';
import ProductCard from './ProductCard';
import { ShoppingBag, Info } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  recommendedProductId?: string;
  optimizedQuery?: string;
  isMockData?: boolean;
}

export default function ProductGrid({
  products,
  recommendedProductId,
  optimizedQuery,
  isMockData = false,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500 gap-4">
        <ShoppingBag className="w-16 h-16 text-gray-700" />
        <p className="text-lg">No se encontraron productos</p>
        <p className="text-sm">Intenta con otra búsqueda</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Encabezado de resultados */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            🏆 Top {products.length} Productos
          </h2>
          {optimizedQuery && (
            <p className="text-sm text-gray-400 mt-1">
              Resultados para:{' '}
              <span className="text-amazon-orange font-medium">{optimizedQuery}</span>
            </p>
          )}
        </div>

        {isMockData && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-900/30 border border-yellow-700/50 rounded-lg">
            <Info className="w-4 h-4 text-yellow-400 flex-shrink-0" />
            <span className="text-xs text-yellow-400">
              Datos de demostración — Configura las APIs para resultados reales
            </span>
          </div>
        )}
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            rank={index + 1}
            isRecommended={product.id === recommendedProductId}
          />
        ))}
      </div>
    </div>
  );
}
