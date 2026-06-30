# 🛒 Amazon AI Finder

Aplicación web con **Inteligencia Artificial** para encontrar los **5 mejores productos en Amazon USA** con los mejores precios, marcas reconocidas y códigos promocionales activos.

![Next.js](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai)

---

## ✨ Funcionalidades

| Característica | Descripción |
|---|---|
| 🤖 **Búsqueda con IA** | Describe en español o inglés lo que buscas; GPT-4o optimiza los términos para Amazon |
| 🏆 **Top 5 productos** | Muestra las 5 mejores opciones filtradas por Best Sellers, rating ≥ 4★ y marcas reconocidas |
| 💰 **Mejores precios** | Precio actual, precio original tachado y porcentaje de descuento en cada card |
| 🏷️ **Códigos promocionales** | Cupones activos por producto con botón de copiado (ej: `SAVE10`, `PRIME20`, `DEAL15`) |
| ⚡ **Ofertas del día** | Sección de Lightning Deals con barra de progreso y cuenta regresiva |
| 🎯 **Recomendación IA** | Análisis personalizado post-búsqueda indicando la mejor opción y por qué |
| 🔍 **Filtros avanzados** | Rango de precio, categoría y ordenamiento (precio / rating / descuento / más vendidos) |
| 📱 **Responsive** | Mobile-first con diseño oscuro elegante en naranja/negro (colores Amazon) |
| 🔄 **Fallback automático** | Si las APIs no están configuradas, usa datos mock realistas sin error |

---

## 🖥️ Preview

```
┌─────────────────────────────────────────────┐
│  🛒 Amazon AI Finder        Powered by GPT-4o│
├─────────────────────────────────────────────┤
│  ┌─────────────────────────────────────┐    │
│  │ 🔍 auriculares bluetooth para gym...│ 🤖 │
│  └─────────────────────────────────────┘    │
│                                             │
│  🏆 Top 5 Productos                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──┐ │
│  │Sony  │ │Apple │ │Bose  │ │Apple │ │  │  │
│  │WH-X  │ │AirP. │ │QC45  │ │Watch │ │..│  │
│  │$279  │ │$189  │ │$229  │ │$429  │ │  │  │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──┘  │
│                                             │
│  🤖 Recomendación IA: Te recomendamos...    │
└─────────────────────────────────────────────┘
```

---

## 🚀 Instalación rápida

### Prerrequisitos

- **Node.js** 18.17+ ([descargar](https://nodejs.org))
- **npm** 9+ (incluido con Node.js)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/dfgarcia2908/amazon-ai-app.git
cd amazon-ai-app

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus API keys (ver sección siguiente)

# 4. Iniciar en desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador. 🎉

> **Sin API keys** la app funciona igual con datos de demostración realistas.

---

## 🔑 Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# OpenAI GPT-4o (recomendaciones IA y optimización de búsqueda)
OPENAI_API_KEY=sk-...

# Amazon Product Advertising API 5.0 (productos reales)
AMAZON_ACCESS_KEY=AKID...
AMAZON_SECRET_KEY=...
AMAZON_PARTNER_TAG=tu-tag-20

# RapidAPI Amazon Data API (alternativa/fallback)
RAPIDAPI_KEY=...
```

### ¿Cómo obtener cada API key?

#### OpenAI API Key
1. Ve a [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Haz clic en **"Create new secret key"**
3. Copia la key (solo se muestra una vez)
4. Requiere saldo en la cuenta (~$0.01 por búsqueda con GPT-4o)

#### Amazon PA-API 5.0
1. Regístrate en [Amazon Associates](https://affiliate-program.amazon.com/)
2. Una vez aprobado, ve a **Tools → Product Advertising API**
3. Crea credenciales de acceso (Access Key + Secret Key)
4. Tu Partner Tag tiene el formato `usuario-20`
5. ⚠️ Requiere **al menos 3 ventas cualificadas** antes de obtener acceso completo a la API

#### RapidAPI (alternativa más fácil)
1. Crea cuenta en [rapidapi.com](https://rapidapi.com)
2. Suscríbete a [Real-Time Amazon Data API](https://rapidapi.com/real-time-amazon-data/api/real-time-amazon-data)
3. El plan gratuito incluye **100 requests/mes**
4. Copia tu `X-RapidAPI-Key` del dashboard

---

## 🏗️ Estructura del proyecto

```
amazon-ai-app/
├── app/
│   ├── layout.tsx              # Layout principal + metadata SEO
│   ├── page.tsx                # Página principal (buscador + resultados)
│   ├── globals.css             # Estilos globales TailwindCSS
│   └── api/
│       ├── search/route.ts     # POST: búsqueda + optimización IA
│       ├── ai-recommend/route.ts # POST: recomendación GPT-4o
│       └── coupons/route.ts    # GET: cupones y Lightning Deals
├── components/
│   ├── SearchBar.tsx           # Barra de búsqueda con ejemplos
│   ├── ProductCard.tsx         # Card con imagen, precio, rating, cupón
│   ├── ProductGrid.tsx         # Grid responsivo de 5 productos
│   ├── AIRecommendation.tsx    # Sección de recomendación IA
│   ├── CouponBadge.tsx         # Badge de cupón con botón copiar
│   ├── PriceFilter.tsx         # Filtros de precio, categoría y orden
│   └── LoadingSpinner.tsx      # Animación de carga
├── lib/
│   ├── amazon.ts               # Integración Amazon PA-API + RapidAPI
│   ├── openai.ts               # Integración GPT-4o
│   ├── coupons.ts              # Gestión de cupones y Lightning Deals
│   └── mockData.ts             # Datos demo (10 productos, 5 categorías)
├── types/
│   └── index.ts                # Interfaces TypeScript (Product, Coupon, etc.)
├── .env.example                # Plantilla de variables de entorno
├── next.config.js              # Configuración Next.js (dominios de imagen)
├── tailwind.config.ts          # Tema personalizado (colores Amazon)
└── tsconfig.json               # Configuración TypeScript estricta
```

---

## 🔌 API Endpoints

### `POST /api/search`
Busca productos en Amazon con optimización IA.

```json
// Request
{
  "query": "auriculares bluetooth para gym",
  "language": "es",
  "filters": {
    "minPrice": 50,
    "maxPrice": 300,
    "sortBy": "rating"
  }
}

// Response
{
  "products": [...],
  "optimizedQuery": "wireless bluetooth headphones gym sport",
  "totalResults": 5,
  "isMockData": false
}
```

### `POST /api/ai-recommend`
Genera recomendación personalizada con GPT-4o.

```json
// Request
{ "products": [...], "originalQuery": "auriculares para gym", "language": "es" }

// Response
{
  "recommendation": "Te recomendamos el Sony WH-1000XM5...",
  "bestProductId": "B0BQJHZBKK",
  "reasoning": "Mayor puntuación combinada de rating y reseñas",
  "isMockData": false
}
```

### `GET /api/coupons`
Obtiene cupones activos y Lightning Deals.

---

## 🛠️ Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| **Next.js** | 15.5.18 | Framework fullstack (App Router) |
| **TypeScript** | 5 | Tipado estricto en todo el proyecto |
| **TailwindCSS** | 3.4 | Estilos utility-first |
| **OpenAI SDK** | 4.52 | Integración GPT-4o |
| **Lucide React** | 0.417 | Iconos SVG |
| **Framer Motion** | 11 | Animaciones (instalado, listo para usar) |

---

## 📦 Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo en http://localhost:3000
npm run build    # Build de producción optimizado
npm run start    # Inicia el servidor de producción
npm run lint     # Analiza el código con ESLint
```

---

## 🚀 Deploy en Vercel

La forma más sencilla de desplegar la app:

1. **Importar en Vercel:**
   ```
   https://vercel.com/new/clone?repository-url=https://github.com/dfgarcia2908/amazon-ai-app
   ```

2. **Configurar variables de entorno** en el dashboard de Vercel:
   - `OPENAI_API_KEY`
   - `AMAZON_ACCESS_KEY` / `AMAZON_SECRET_KEY` / `AMAZON_PARTNER_TAG`
   - `RAPIDAPI_KEY`

3. **Deploy automático** en cada push a `main`

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/dfgarcia2908/amazon-ai-app)

---

## 🗂️ Datos de demostración

Cuando las APIs no están configuradas, la app usa datos mock realistas:

| Categoría | Productos incluidos |
|---|---|
| 🎧 Auriculares | Sony WH-1000XM5, AirPods Pro 2, Bose QC45 |
| ⌚ Smartwatch | Apple Watch Series 9, Samsung Galaxy Watch 6 |
| 💻 Laptops | MacBook Air M3, ASUS ROG Zephyrus G16 |
| 📺 Televisores | LG C3 OLED 65", Samsung QLED 4K Q80C |
| 📷 Cámaras | Sony Alpha 7 IV |

**Códigos de cupón de demo:** `SAVE10` · `PRIME20` · `DEAL15` · `TECHSAVE` · `FLASH30`

---

## 📄 Licencia

MIT — libre para uso personal y comercial.

---

*Desarrollado con ❤️ usando Next.js 15 + GPT-4o · No afiliado con Amazon.com, Inc.*
