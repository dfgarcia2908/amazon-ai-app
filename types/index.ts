// Interfaces TypeScript para la aplicación Amazon AI

export interface Product {
  id: string;
  asin: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  amazonUrl: string;
  isBestSeller: boolean;
  isAmazonsChoice: boolean;
  category: string;
  coupon?: Coupon;
  features?: string[];
  isPrime?: boolean;
}

export interface Coupon {
  code?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  description: string;
  expiresAt?: string;
  isActive: boolean;
}

export interface SearchFilters {
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  category?: string;
  sortBy?: 'price' | 'rating' | 'bestseller' | 'discount';
  sortOrder?: 'asc' | 'desc';
}

export interface SearchRequest {
  query: string;
  filters?: SearchFilters;
  language?: 'es' | 'en';
}

export interface SearchResponse {
  products: Product[];
  optimizedQuery: string;
  totalResults: number;
  isMockData: boolean;
  error?: string;
}

export interface AIRecommendationRequest {
  products: Product[];
  originalQuery: string;
  language?: 'es' | 'en';
}

export interface AIRecommendationResponse {
  recommendation: string;
  bestProductId: string;
  reasoning: string;
  isMockData: boolean;
  error?: string;
}

export interface LightningDeal {
  productId: string;
  title: string;
  originalPrice: number;
  dealPrice: number;
  discountPercentage: number;
  imageUrl: string;
  amazonUrl: string;
  endsAt: string;
  claimedPercentage: number;
}

export interface CouponsResponse {
  coupons: Coupon[];
  lightningDeals: LightningDeal[];
  isMockData: boolean;
  error?: string;
}

export interface AppState {
  isLoading: boolean;
  searchQuery: string;
  products: Product[];
  aiRecommendation: AIRecommendationResponse | null;
  filters: SearchFilters;
  error: string | null;
  isMockData: boolean;
}
