'use client';

// Componente: Barra de búsqueda principal con IA
import { useState, KeyboardEvent } from 'react';
import { Search, Sparkles, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const EXAMPLE_QUERIES = [
  'auriculares bluetooth para gym',
  'smartwatch con GPS y monitor cardíaco',
  'laptop gaming bajo presupuesto',
  'cámara para fotografía de viaje',
  'televisor 4K para sala grande',
];

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const handleSearch = () => {
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    onSearch(example);
    setPlaceholderIndex((prev) => (prev + 1) % EXAMPLE_QUERIES.length);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {/* Barra de búsqueda principal */}
      <div className="relative flex items-center">
        <div className="absolute left-4 text-gray-400">
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-amazon-orange" />
          ) : (
            <Search className="w-5 h-5" />
          )}
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ej: ${EXAMPLE_QUERIES[placeholderIndex]}...`}
          className="w-full pl-12 pr-36 py-4 bg-amazon-navy border border-amazon-light rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-transparent text-lg transition-all duration-200"
          disabled={isLoading}
        />

        <button
          onClick={handleSearch}
          disabled={!query.trim() || isLoading}
          className="absolute right-2 flex items-center gap-2 px-4 py-2.5 bg-amazon-orange text-black font-semibold rounded-lg hover:bg-amazon-yellow transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Buscar con IA</span>
          <span className="sm:hidden">Buscar</span>
        </button>
      </div>

      {/* Ejemplos de búsqueda */}
      <div className="flex flex-wrap gap-2 justify-center">
        <span className="text-gray-500 text-sm self-center">Prueba:</span>
        {EXAMPLE_QUERIES.slice(0, 4).map((example) => (
          <button
            key={example}
            onClick={() => handleExampleClick(example)}
            disabled={isLoading}
            className="px-3 py-1.5 text-xs bg-amazon-navy border border-amazon-light text-gray-300 rounded-full hover:border-amazon-orange hover:text-amazon-orange transition-all duration-200 disabled:opacity-50"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
