// Funciones para obtener cupones y promociones de Amazon
// Con datos mock para demostración

import { Coupon, LightningDeal } from '@/types';

// Cupones de ejemplo para demostración
const MOCK_COUPONS: Coupon[] = [
  {
    code: 'SAVE10',
    discountType: 'percentage',
    discountValue: 10,
    description: '10% de descuento en productos seleccionados',
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
  {
    code: 'PRIME20',
    discountType: 'percentage',
    discountValue: 20,
    description: '20% de descuento exclusivo para miembros Prime',
    expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
  {
    code: 'DEAL15',
    discountType: 'percentage',
    discountValue: 15,
    description: '15% de descuento en electrónica',
    expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
  {
    code: 'TECHSAVE',
    discountType: 'fixed',
    discountValue: 25,
    description: '$25 de descuento en compras mayores a $100',
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
  {
    code: 'FLASH30',
    discountType: 'percentage',
    discountValue: 30,
    description: '30% de descuento - Oferta relámpago de 24 horas',
    expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    isActive: true,
  },
];

// Lightning Deals (Ofertas del día) de ejemplo
const MOCK_LIGHTNING_DEALS: LightningDeal[] = [
  {
    productId: 'B09G9FPHY6',
    title: 'Apple AirPods Pro (2nd Generation)',
    originalPrice: 249.0,
    dealPrice: 189.0,
    discountPercentage: 24,
    imageUrl: 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SL1500_.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B09G9FPHY6',
    endsAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    claimedPercentage: 67,
  },
  {
    productId: 'B08N5WRWNW',
    title: 'Apple Watch Series 9 GPS 41mm',
    originalPrice: 399.0,
    dealPrice: 299.0,
    discountPercentage: 25,
    imageUrl: 'https://m.media-amazon.com/images/I/71mSxg4lEWL._AC_SL1500_.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B08N5WRWNW',
    endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    claimedPercentage: 83,
  },
  {
    productId: 'B0BQJGNMV5',
    title: 'Samsung Galaxy Tab S9 FE WiFi 128GB',
    originalPrice: 449.99,
    dealPrice: 329.99,
    discountPercentage: 27,
    imageUrl: 'https://m.media-amazon.com/images/I/71Dp4RjFmgL._AC_SL1500_.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0BQJGNMV5',
    endsAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    claimedPercentage: 45,
  },
];

// Obtiene cupones para un producto específico
export function getCouponsForProduct(productId: string): Coupon | undefined {
  // En producción, aquí se consultaría la API de cupones de Amazon
  // Por ahora, asignamos cupones de forma pseudo-aleatoria basados en el ID
  const hashCode = productId.split('').reduce((a, b) => {
    const c = (a << 5) - a + b.charCodeAt(0);
    return c & c;
  }, 0);

  const index = Math.abs(hashCode) % (MOCK_COUPONS.length + 2); // +2 para que no todos tengan cupón

  if (index < MOCK_COUPONS.length) {
    return MOCK_COUPONS[index];
  }
  return undefined;
}

// Obtiene todos los cupones disponibles
export async function getAllCoupons(): Promise<{
  coupons: Coupon[];
  lightningDeals: LightningDeal[];
  isMockData: boolean;
}> {
  // En producción, aquí se consultaría la API de Amazon para cupones reales
  // Por ahora retornamos datos mock
  return {
    coupons: MOCK_COUPONS,
    lightningDeals: MOCK_LIGHTNING_DEALS,
    isMockData: true,
  };
}

// Formatea el valor de un cupón para mostrar
export function formatCouponValue(coupon: Coupon): string {
  if (coupon.discountType === 'percentage') {
    return `${coupon.discountValue}% OFF`;
  }
  return `$${coupon.discountValue} OFF`;
}

// Verifica si un cupón está expirado
export function isCouponExpired(coupon: Coupon): boolean {
  if (!coupon.expiresAt) return false;
  return new Date(coupon.expiresAt) < new Date();
}

// Calcula el tiempo restante de un deal
export function getTimeRemaining(endsAt: string): string {
  const remaining = new Date(endsAt).getTime() - Date.now();
  if (remaining <= 0) return 'Expirado';

  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m restantes`;
  }
  return `${minutes}m restantes`;
}
