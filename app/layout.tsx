import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NeuroKids | Clínica de Psicología Infantil en Moquegua, Perú',
  description: 'NeuroKids es la clínica líder en psicología infantil, terapia de lenguaje, terapia ocupacional y estimulación temprana en Moquegua, Perú. Impulsamos el potencial de cada niño.',
  keywords: 'psicología infantil Moquegua, psicólogo infantil Moquegua, terapia de lenguaje Moquegua, terapia ocupacional Moquegua, autismo Moquegua, TDAH Moquegua, NeuroKids Moquegua',
  openGraph: {
    title: 'NeuroKids | Clínica de Psicología Infantil en Moquegua',
    description: 'Impulsamos el potencial de cada niño. Terapias especializadas basadas en evidencia científica.',
    url: 'https://neurokids.pe',
    siteName: 'NeuroKids',
    locale: 'es_PE',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Dark mode: read preference before first paint to avoid flash */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('nk-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`
        }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "name": "NeuroKids",
              "description": "Clínica especializada en psicología infantil, terapia de lenguaje, terapia ocupacional y estimulación temprana.",
              "url": "https://neurokids.pe",
              "telephone": "+51-982-349-479",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Av. Principal 123",
                "addressLocality": "Moquegua",
                "addressRegion": "Moquegua",
                "addressCountry": "PE"
              },
              "openingHours": "Mo-Fr 08:00-18:00, Sa 08:00-13:00",
              "medicalSpecialty": ["Pediatric Psychology", "Speech Therapy", "Occupational Therapy"],
              "priceRange": "$$",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500"
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
