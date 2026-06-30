'use client';

// Componente: Animación de carga
import { Loader2, Sparkles } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingSpinner({
  message = 'Buscando los mejores productos...',
  fullScreen = false,
}: LoadingSpinnerProps) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Spinner animado */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-amazon-light animate-spin border-t-amazon-orange" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-amazon-orange" />
        </div>
      </div>

      {/* Texto */}
      <div className="text-center space-y-1">
        <p className="text-white font-medium">{message}</p>
        <p className="text-gray-500 text-sm">Analizando con IA...</p>
      </div>

      {/* Puntos animados */}
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-amazon-orange"
            style={{
              animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-amazon-dark/90 backdrop-blur-sm flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20">
      {content}
    </div>
  );
}
