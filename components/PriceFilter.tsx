'use client';

// Componente: Filtros de precio y categoría
import { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { SearchFilters } from '@/types';
import { PRODUCT_CATEGORIES } from '@/lib/mockData';

interface PriceFilterProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

export default function PriceFilter({ filters, onFiltersChange }: PriceFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localMinPrice, setLocalMinPrice] = useState(String(filters.minPrice || ''));
  const [localMaxPrice, setLocalMaxPrice] = useState(String(filters.maxPrice || ''));

  const hasActiveFilters =
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.category ||
    filters.sortBy;

  const handleApply = () => {
    onFiltersChange({
      ...filters,
      minPrice: localMinPrice ? parseFloat(localMinPrice) : undefined,
      maxPrice: localMaxPrice ? parseFloat(localMaxPrice) : undefined,
    });
  };

  const handleClear = () => {
    setLocalMinPrice('');
    setLocalMaxPrice('');
    onFiltersChange({});
  };

  return (
    <div className="w-full">
      {/* Botón de filtros */}
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
            hasActiveFilters
              ? 'border-amazon-orange text-amazon-orange bg-amazon-orange/10'
              : 'border-amazon-light text-gray-400 hover:border-amazon-orange/50 hover:text-gray-300'
          }`}
        >
          <Filter className="w-4 h-4" />
          Filtros
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-amazon-orange" />
          )}
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Ordenar por */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Ordenar por:</span>
          <select
            value={filters.sortBy || ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                sortBy: (e.target.value as SearchFilters['sortBy']) || undefined,
                sortOrder: e.target.value === 'price' ? 'asc' : 'desc',
              })
            }
            className="bg-amazon-navy border border-amazon-light text-gray-300 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-amazon-orange"
          >
            <option value="">Relevancia</option>
            <option value="price">Menor precio</option>
            <option value="rating">Mejor rating</option>
            <option value="bestseller">Más vendidos</option>
            <option value="discount">Mayor descuento</option>
          </select>
        </div>

        {/* Limpiar filtros */}
        {hasActiveFilters && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-400 transition-colors"
          >
            <X className="w-3 h-3" />
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Panel de filtros expandible */}
      {isOpen && (
        <div className="mt-3 p-4 bg-amazon-navy border border-amazon-light rounded-xl space-y-4">
          {/* Rango de precio */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Rango de precio (USD)</h4>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Mínimo</label>
                <input
                  type="number"
                  value={localMinPrice}
                  onChange={(e) => setLocalMinPrice(e.target.value)}
                  placeholder="$0"
                  min="0"
                  className="w-full bg-amazon-dark border border-amazon-light rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-amazon-orange"
                />
              </div>
              <span className="text-gray-600 mt-5">—</span>
              <div className="flex-1">
                <label className="text-xs text-gray-500 mb-1 block">Máximo</label>
                <input
                  type="number"
                  value={localMaxPrice}
                  onChange={(e) => setLocalMaxPrice(e.target.value)}
                  placeholder="$9999"
                  min="0"
                  className="w-full bg-amazon-dark border border-amazon-light rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-amazon-orange"
                />
              </div>
            </div>
          </div>

          {/* Categoría */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Categoría</h4>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      category: cat.value || undefined,
                    })
                  }
                  className={`px-3 py-1.5 text-xs rounded-full border transition-all duration-200 ${
                    filters.category === cat.value
                      ? 'border-amazon-orange text-amazon-orange bg-amazon-orange/10'
                      : 'border-amazon-light text-gray-400 hover:border-amazon-orange/50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Botón aplicar */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleApply}
              className="px-4 py-2 bg-amazon-orange text-black text-sm font-semibold rounded-lg hover:bg-amazon-yellow transition-colors"
            >
              Aplicar filtros
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-amazon-light text-gray-400 text-sm rounded-lg hover:border-amazon-orange/50 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
