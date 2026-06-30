'use client';

// Componente: Sección de recomendación IA
import { Sparkles, Bot, Lightbulb } from 'lucide-react';
import { AIRecommendationResponse } from '@/types';

interface AIRecommendationProps {
  recommendation: AIRecommendationResponse;
}

export default function AIRecommendation({ recommendation }: AIRecommendationProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-amazon-orange/30 bg-gradient-to-br from-amazon-navy via-amazon-dark to-amazon-navy">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-amazon-orange/20 to-transparent border-b border-amazon-orange/20">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amazon-orange/20 border border-amazon-orange/30">
          <Bot className="w-5 h-5 text-amazon-orange" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Recomendación IA</h3>
          <p className="text-xs text-gray-400">
            Análisis personalizado por GPT-4o
            {recommendation.isMockData && ' (modo demo)'}
          </p>
        </div>
        <div className="ml-auto">
          <Sparkles className="w-5 h-5 text-amazon-orange animate-pulse" />
        </div>
      </div>

      {/* Contenido */}
      <div className="px-6 py-5 space-y-4">
        {/* Recomendación principal */}
        <p className="text-gray-200 text-base leading-relaxed">
          {/* Renderizar con formato de negrita simplificado */}
          {recommendation.recommendation.split(/\*\*(.*?)\*\*/).map((part, i) =>
            i % 2 === 0 ? (
              <span key={i}>{part}</span>
            ) : (
              <strong key={i} className="text-amazon-orange font-semibold">
                {part}
              </strong>
            )
          )}
        </p>

        {/* Razonamiento técnico */}
        {recommendation.reasoning && (
          <div className="flex items-start gap-2.5 p-3 bg-amazon-orange/10 rounded-lg border border-amazon-orange/20">
            <Lightbulb className="w-4 h-4 text-amazon-orange flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-300">
              <span className="font-semibold text-amazon-orange">Criterio principal: </span>
              {recommendation.reasoning}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
