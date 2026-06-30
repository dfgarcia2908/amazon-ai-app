// API Route: Búsqueda de productos en Amazon con IA
// POST /api/search

import { NextRequest, NextResponse } from 'next/server';
import { searchAmazonProducts } from '@/lib/amazon';
import { optimizeSearchQuery } from '@/lib/openai';
import { getCouponsForProduct } from '@/lib/coupons';
import { SearchRequest, SearchResponse } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<SearchResponse>> {
  try {
    const body: SearchRequest = await request.json();

    if (!body.query || body.query.trim() === '') {
      return NextResponse.json(
        {
          products: [],
          optimizedQuery: '',
          totalResults: 0,
          isMockData: true,
          error: 'Por favor ingresa un término de búsqueda',
        },
        { status: 400 }
      );
    }

    const query = body.query.trim();
    const language = body.language || 'es';

    // Paso 1: Optimizar la búsqueda con IA
    const { optimizedQuery } = await optimizeSearchQuery(query, language);

    // Paso 2: Buscar productos en Amazon
    const { products, isMockData } = await searchAmazonProducts(
      optimizedQuery,
      body.filters
    );

    // Paso 3: Agregar cupones a los productos
    const productsWithCoupons = products.map(product => ({
      ...product,
      coupon: product.coupon || getCouponsForProduct(product.id),
    }));

    return NextResponse.json({
      products: productsWithCoupons,
      optimizedQuery,
      totalResults: productsWithCoupons.length,
      isMockData,
    });
  } catch (error) {
    console.error('Error en /api/search:', error);
    return NextResponse.json(
      {
        products: [],
        optimizedQuery: '',
        totalResults: 0,
        isMockData: true,
        error: 'Error interno del servidor. Por favor intenta de nuevo.',
      },
      { status: 500 }
    );
  }
}
