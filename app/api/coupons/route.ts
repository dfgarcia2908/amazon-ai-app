// API Route: Obtener cupones y ofertas del día
// GET /api/coupons

import { NextResponse } from 'next/server';
import { getAllCoupons } from '@/lib/coupons';
import { CouponsResponse } from '@/types';

export async function GET(): Promise<NextResponse<CouponsResponse>> {
  try {
    const result = await getAllCoupons();
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error en /api/coupons:', error);
    return NextResponse.json(
      {
        coupons: [],
        lightningDeals: [],
        isMockData: true,
        error: 'Error al obtener cupones',
      },
      { status: 500 }
    );
  }
}
