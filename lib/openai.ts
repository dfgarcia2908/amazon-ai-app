// Funciones para interactuar con OpenAI GPT-4o
// Con fallback automático cuando la API key no está configurada

import OpenAI from 'openai';
import { Product } from '@/types';

// Inicializar cliente OpenAI solo si hay API key
function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Convierte una búsqueda en lenguaje natural a términos optimizados para Amazon
export async function optimizeSearchQuery(
  query: string,
  language: 'es' | 'en' = 'es'
): Promise<{ optimizedQuery: string; isMockData: boolean }> {
  const client = getOpenAIClient();

  if (!client) {
    // Fallback: limpiar la query manualmente
    return {
      optimizedQuery: cleanQuery(query),
      isMockData: true,
    };
  }

  try {
    const systemPrompt =
      language === 'es'
        ? 'Eres un experto en búsquedas de Amazon USA. Convierte la consulta del usuario en términos de búsqueda óptimos para Amazon en inglés. Responde SOLO con los términos de búsqueda, sin explicaciones. Máximo 8 palabras.'
        : 'You are an Amazon USA search expert. Convert the user query into optimal Amazon search terms in English. Respond ONLY with search terms, no explanations. Maximum 8 words.';

    const completion = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: query },
      ],
      max_tokens: 50,
      temperature: 0.3,
    });

    const optimizedQuery = completion.choices[0]?.message?.content?.trim() || cleanQuery(query);
    return { optimizedQuery, isMockData: false };
  } catch (error) {
    console.error('Error al optimizar búsqueda con OpenAI:', error);
    return { optimizedQuery: cleanQuery(query), isMockData: true };
  }
}

// Genera una recomendación personalizada basada en los productos encontrados
export async function generateAIRecommendation(
  products: Product[],
  originalQuery: string,
  language: 'es' | 'en' = 'es'
): Promise<{ recommendation: string; bestProductId: string; reasoning: string; isMockData: boolean }> {
  const client = getOpenAIClient();

  if (!client || products.length === 0) {
    return getMockRecommendation(products, language);
  }

  try {
    const productList = products
      .map(
        (p, i) =>
          `${i + 1}. ${p.title} - Marca: ${p.brand} - Precio: $${p.price} - Rating: ${p.rating}/5 (${p.reviewCount} reseñas) - Descuento: ${p.discountPercentage || 0}%${p.isBestSeller ? ' - BEST SELLER' : ''}${p.isAmazonsChoice ? " - AMAZON'S CHOICE" : ''}`
      )
      .join('\n');

    const systemPrompt =
      language === 'es'
        ? `Eres un experto en productos de Amazon USA. Analiza los siguientes productos y recomienda el mejor para el usuario que buscó: "${originalQuery}". 
Responde en JSON con este formato exacto:
{
  "recommendation": "Tu recomendación completa y personalizada aquí (2-3 oraciones)",
  "bestProductIndex": 1,
  "reasoning": "Razón técnica breve (1 oración)"
}
Considera: precio, calidad (rating), popularidad (reseñas), marca reconocida, descuentos activos.`
        : `You are an Amazon USA product expert. Analyze the following products and recommend the best one for the user who searched: "${originalQuery}".
Respond in JSON with this exact format:
{
  "recommendation": "Your complete and personalized recommendation here (2-3 sentences)",
  "bestProductIndex": 1,
  "reasoning": "Brief technical reason (1 sentence)"
}
Consider: price, quality (rating), popularity (reviews), recognized brand, active discounts.`;

    const completion = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: productList },
      ],
      max_tokens: 300,
      temperature: 0.5,
      response_format: { type: 'json_object' },
    });

    const responseText = completion.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(responseText);

    const bestIndex = Math.max(0, Math.min(4, (parsed.bestProductIndex || 1) - 1));
    return {
      recommendation: parsed.recommendation || getMockRecommendation(products, language).recommendation,
      bestProductId: products[bestIndex]?.id || products[0]?.id || '',
      reasoning: parsed.reasoning || '',
      isMockData: false,
    };
  } catch (error) {
    console.error('Error al generar recomendación con OpenAI:', error);
    return getMockRecommendation(products, language);
  }
}

// Limpia y simplifica una query sin usar IA
function cleanQuery(query: string): string {
  // Eliminar palabras comunes en español que no son útiles para Amazon
  const stopWords = [
    'quiero', 'busco', 'necesito', 'dame', 'muéstrame', 'un', 'una', 'unos',
    'unas', 'el', 'la', 'los', 'las', 'de', 'para', 'con', 'que', 'sea',
    'buen', 'buena', 'buenos', 'buenas', 'mejor', 'i', 'want', 'need', 'looking',
    'for', 'a', 'an', 'the', 'good', 'best',
  ];

  return query
    .split(' ')
    .filter(word => !stopWords.includes(word.toLowerCase()))
    .join(' ')
    .trim() || query;
}

// Genera una recomendación mock cuando OpenAI no está disponible
function getMockRecommendation(
  products: Product[],
  language: 'es' | 'en'
): { recommendation: string; bestProductId: string; reasoning: string; isMockData: boolean } {
  // Encontrar el mejor producto basado en rating y reseñas
  const best = products.reduce((prev, curr) => {
    const prevScore = prev.rating * Math.log10(Math.max(prev.reviewCount, 1));
    const currScore = curr.rating * Math.log10(Math.max(curr.reviewCount, 1));
    return currScore > prevScore ? curr : prev;
  }, products[0] || { id: '', brand: '', title: '', rating: 0, reviewCount: 0 } as Product);

  const recommendation =
    language === 'es'
      ? `🤖 Basado en el análisis de precio, calidad y popularidad, te recomendamos el **${best.title}** de **${best.brand}**. Con un rating de ${best.rating}/5 y ${best.reviewCount.toLocaleString()} reseñas, es la opción más equilibrada entre calidad y precio.`
      : `🤖 Based on price, quality, and popularity analysis, we recommend the **${best.title}** by **${best.brand}**. With a ${best.rating}/5 rating and ${best.reviewCount.toLocaleString()} reviews, it offers the best balance of quality and price.`;

  return {
    recommendation,
    bestProductId: best.id,
    reasoning:
      language === 'es'
        ? 'Mayor puntuación combinada de rating y número de reseñas'
        : 'Highest combined score of rating and number of reviews',
    isMockData: true,
  };
}
