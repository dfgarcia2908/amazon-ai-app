'use client';

// Componente: Card de producto con toda la información
import Image from 'next/image';
import { Star, ExternalLink, Award, Zap, Crown } from 'lucide-react';
import { Product } from '@/types';
import CouponBadge from './CouponBadge';

// Verifica si una URL pertenece al CDN de imágenes de Amazon usando el hostname
function isAmazonImageUrl(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return hostname === 'm.media-amazon.com' ||
      hostname === 'images-na.ssl-images-amazon.com' ||
      hostname === 'images-eu.ssl-images-amazon.com' ||
      hostname.endsWith('.ssl-images-amazon.com') ||
      hostname.endsWith('.media-amazon.com');
  } catch {
    return false;
  }
}

interface ProductCardProps {
  product: Product;
  rank: number;
  isRecommended?: boolean;
}

export default function ProductCard({ product, rank, isRecommended = false }: ProductCardProps) {
  const hasDiscount = product.discountPercentage && product.discountPercentage > 0;

  return (
    <div
      className={`relative flex flex-col bg-amazon-navy rounded-xl overflow-hidden border transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl ${
        isRecommended
          ? 'border-amazon-orange shadow-lg shadow-amazon-orange/20'
          : 'border-amazon-light hover:border-amazon-orange/50'
      }`}
    >
      {/* Badge de recomendación IA */}
      {isRecommended && (
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-center gap-1.5 py-1.5 bg-amazon-orange text-black text-xs font-bold">
          <Crown className="w-3.5 h-3.5" />
          Recomendado por IA
        </div>
      )}

      {/* Imagen del producto */}
      <div className={`relative bg-white flex items-center justify-center p-4 ${isRecommended ? 'pt-8' : ''}`} style={{ height: '200px' }}>
        {/* Número de ranking */}
        <div className="absolute top-3 left-3 w-7 h-7 flex items-center justify-center bg-amazon-dark/80 text-white text-sm font-bold rounded-full">
          {rank}
        </div>

        {/* Badge de descuento */}
        {hasDiscount && (
          <div className="absolute top-3 right-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
            -{product.discountPercentage}%
          </div>
        )}

        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={180}
            height={160}
            className="object-contain max-h-[160px]"
            unoptimized={isAmazonImageUrl(product.imageUrl)}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gray-100 text-gray-400 text-4xl">
            📦
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Badges (Best Seller / Amazon's Choice) */}
        <div className="flex flex-wrap gap-1.5">
          {product.isBestSeller && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-900/50 border border-orange-600/50 text-orange-400 text-xs font-semibold rounded">
              <Zap className="w-3 h-3" />
              Best Seller
            </span>
          )}
          {product.isAmazonsChoice && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-900/50 border border-blue-600/50 text-blue-400 text-xs font-semibold rounded">
              <Award className="w-3 h-3" />
              Amazon&apos;s Choice
            </span>
          )}
          {product.isPrime && (
            <span className="px-2 py-0.5 bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-semibold rounded">
              Prime
            </span>
          )}
        </div>

        {/* Marca y título */}
        <div>
          <p className="text-xs text-amazon-orange font-medium mb-1">{product.brand}</p>
          <h3 className="text-sm text-white font-medium leading-snug line-clamp-3">
            {product.title}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= Math.round(product.rating)
                    ? 'text-amazon-yellow fill-amazon-yellow'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-amazon-yellow">{product.rating}</span>
          <span className="text-xs text-gray-400">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Precio */}
        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through mb-0.5">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Cupón */}
        {product.coupon && product.coupon.isActive && (
          <CouponBadge coupon={product.coupon} />
        )}

        {/* Spacer para empujar el botón al fondo */}
        <div className="flex-1" />

        {/* Botón Ver en Amazon */}
        <a
          href={product.amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-amazon-orange hover:bg-amazon-yellow text-black font-semibold text-sm rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-amazon-orange/30"
        >
          <ExternalLink className="w-4 h-4" />
          Ver en Amazon
        </a>
      </div>
    </div>
  );
}
