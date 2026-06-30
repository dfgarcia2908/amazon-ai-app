// API Route: Recomendación IA con GPT-4o
// POST /api/ai-recommend

import { NextRequest, NextResponse } from 'next/server';
import { generateAIRecommendation } from '@/lib/openai';
import { AIRecommendationRequest, AIRecommendationResponse } from '@/types';

export async function POST(
  request: NextRequest
): Promise<NextResponse<AIRecommendationResponse>> {
  try {
    const body: AIRecommendationRequest = await request.json();

    if (!body.products || body.products.length === 0) {
      return NextResponse.json(
        {
          recommendation: 'No hay productos para analizar.',
          bestProductId: '',
          reasoning: '',
          isMockData: true,
          error: 'Se requieren productos para generar recomendaciones',
        },
        { status: 400 }
      );
    }

    const language = body.language || 'es';

    const result = await generateAIRecommendation(
      body.products,
      body.originalQuery,
      language
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error en /api/ai-recommend:', error);
    return NextResponse.json(
      {
        recommendation: 'No se pudo generar la recomendación en este momento.',
        bestProductId: '',
        reasoning: '',
        isMockData: true,
        error: 'Error al generar recomendación IA',
      },
      { status: 500 }
    );
  }
}
