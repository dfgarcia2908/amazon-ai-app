import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Amazon AI Finder — Top 5 productos con IA',
  description:
    'Encuentra los 5 mejores productos en Amazon USA con inteligencia artificial. Mejores precios, códigos promocionales y recomendaciones personalizadas.',
  keywords: ['amazon', 'productos', 'ofertas', 'cupones', 'inteligencia artificial', 'best sellers'],
  openGraph: {
    title: 'Amazon AI Finder',
    description: 'Encuentra los mejores productos en Amazon USA con IA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-amazon-dark">
        {children}
      </body>
    </html>
  );
}
