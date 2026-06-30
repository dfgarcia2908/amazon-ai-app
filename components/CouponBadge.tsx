'use client';

// Componente: Badge de cupón/código promocional
import { Tag, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Coupon } from '@/types';
import { formatCouponValue } from '@/lib/coupons';

interface CouponBadgeProps {
  coupon: Coupon;
  compact?: boolean;
}

export default function CouponBadge({ coupon, compact = false }: CouponBadgeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (coupon.code) {
      navigator.clipboard.writeText(coupon.code).catch(() => {
        // Fallback para navegadores que no soportan clipboard API
        const textarea = document.createElement('textarea');
        textarea.value = coupon.code!;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-1 px-2 py-1 bg-green-900/40 border border-green-700/50 rounded-md">
        <Tag className="w-3 h-3 text-green-400" />
        <span className="text-xs font-semibold text-green-400">
          {formatCouponValue(coupon)}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 p-3 bg-green-900/20 border border-green-700/30 rounded-lg">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Tag className="w-4 h-4 text-green-400 flex-shrink-0" />
          <span className="text-sm font-bold text-green-400">
            Cupón: {formatCouponValue(coupon)}
          </span>
        </div>

        {coupon.code && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 bg-green-800/50 hover:bg-green-700/50 border border-green-600/50 rounded text-xs text-green-300 transition-all duration-200"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span className="font-mono font-bold">{coupon.code}</span>
              </>
            )}
          </button>
        )}
      </div>

      <p className="text-xs text-green-300/70">{coupon.description}</p>
    </div>
  );
}
