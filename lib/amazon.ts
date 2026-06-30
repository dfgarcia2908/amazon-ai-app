// Funciones para interactuar con Amazon Product Advertising API (PA-API 5.0)
// Con fallback automático a datos mock cuando las API keys no están configuradas

import { Product, SearchFilters } from '@/types';
import { MOCK_PRODUCTS } from './mockData';

// Verifica si las credenciales de Amazon están configuradas
function hasAmazonCredentials(): boolean {
  return !!(
    process.env.AMAZON_ACCESS_KEY &&
    process.env.AMAZON_SECRET_KEY &&
    process.env.AMAZON_PARTNER_TAG
  );
}

// Verifica si RapidAPI está configurado como alternativa
function hasRapidAPICredentials(): boolean {
  return !!process.env.RAPIDAPI_KEY;
}

// Busca productos usando RapidAPI Amazon Data API como alternativa
async function searchWithRapidAPI(query: string, filters?: SearchFilters): Promise<Product[]> {
  if (!hasRapidAPICredentials()) {
    throw new Error('RapidAPI key no configurada');
  }

  const url = `https://real-time-amazon-data.p.rapidapi.com/search?query=${encodeURIComponent(query)}&page=1&country=US&sort_by=RELEVANCE&product_condition=ALL&is_prime=false`;

  const response = await fetch(url, {
    headers: {
      'X-RapidAPI-Key': process.env.RAPIDAPI_KEY!,
      'X-RapidAPI-Host': 'real-time-amazon-data.p.rapidapi.com',
    },
  });

  if (!response.ok) {
    throw new Error(`RapidAPI error: ${response.status}`);
  }

  const data = await response.json();
  const items = data.data?.products || [];

  // Mapear los resultados al formato interno
  const products: Product[] = items
    .slice(0, 5)
    .map((item: Record<string, unknown>, index: number) => {
      const price = parseFloat(String(item.product_price || '0').replace(/[^0-9.]/g, '')) || 0;
      const originalPrice = parseFloat(String(item.product_original_price || '0').replace(/[^0-9.]/g, '')) || undefined;
      const discount = originalPrice && price ? Math.round(((originalPrice - price) / originalPrice) * 100) : undefined;

      return {
        id: String(item.asin || `product-${index}`),
        asin: String(item.asin || ''),
        title: String(item.product_title || 'Producto sin nombre'),
        brand: String(item.product_brand || 'Marca desconocida'),
        price,
        originalPrice,
        discountPercentage: discount,
        rating: parseFloat(String(item.product_star_rating || '4.0')) || 4.0,
        reviewCount: parseInt(String(item.product_num_ratings || '0').replace(/[^0-9]/g, ''), 10) || 0,
        imageUrl: String(item.product_photo || ''),
        amazonUrl: String(item.product_url || `https://www.amazon.com/dp/${item.asin}`),
        isBestSeller: Boolean(item.is_best_seller),
        isAmazonsChoice: Boolean(item.is_amazon_choice),
        category: String(item.product_category || 'General'),
        isPrime: Boolean(item.is_prime),
      };
    });

  return applyFilters(products, filters);
}

// Aplica filtros adicionales a los productos
function applyFilters(products: Product[], filters?: SearchFilters): Product[] {
  if (!filters) return products;

  let filtered = [...products];

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters.minRating !== undefined) {
    filtered = filtered.filter(p => p.rating >= filters.minRating!);
  }

  if (filters.category) {
    filtered = filtered.filter(p =>
      p.category.toLowerCase().includes(filters.category!.toLowerCase())
    );
  }

  // Ordenar resultados
  if (filters.sortBy) {
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price':
          return filters.sortOrder === 'desc' ? b.price - a.price : a.price - b.price;
        case 'rating':
          return filters.sortOrder === 'asc' ? a.rating - b.rating : b.rating - a.rating;
        case 'discount':
          return (b.discountPercentage || 0) - (a.discountPercentage || 0);
        case 'bestseller':
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        default:
          return 0;
      }
    });
  }

  return filtered.slice(0, 5);
}

// Función principal para buscar productos en Amazon
export async function searchAmazonProducts(
  query: string,
  filters?: SearchFilters
): Promise<{ products: Product[]; isMockData: boolean }> {
  // Intentar con RapidAPI primero
  if (hasRapidAPICredentials()) {
    try {
      const products = await searchWithRapidAPI(query, filters);
      if (products.length > 0) {
        return { products, isMockData: false };
      }
    } catch (error) {
      console.error('Error con RapidAPI, usando datos mock:', error);
    }
  }

  // Fallback: usar datos mock
  const mockProducts = getMockProducts(query);
  const filtered = applyFilters(mockProducts, filters);
  return { products: filtered, isMockData: true };
}

// Obtiene datos mock filtrados por query
function getMockProducts(query: string): Product[] {
  const queryLower = query.toLowerCase();

  // Intentar encontrar productos relevantes por categoría
  const categoryMatches = MOCK_PRODUCTS.filter(p =>
    p.category.toLowerCase().includes(queryLower) ||
    p.title.toLowerCase().includes(queryLower) ||
    p.brand.toLowerCase().includes(queryLower)
  );

  if (categoryMatches.length >= 3) {
    return categoryMatches.slice(0, 5);
  }

  // Si no hay suficientes coincidencias, retornar todos los mock
  return MOCK_PRODUCTS.slice(0, 5);
}
