import type { Metadata } from 'next';
import './globals.css';
import './refugio.css';
const title = 'Sol — Desarrolladora Full Stack';
const description = 'Portfolio interactivo de Natasha Solange Marcos Curbalan. Explora mis proyectos de desarrollo web, aplicaciones de escritorio y trayectoria profesional.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'es_ES' },
  twitter: { card: 'summary', title, description },
  icons: { icon: '/portraits/sol-profile.webp' },
};

const themeBootstrap = `(() => {
  let saved;
  try { saved = localStorage.getItem('portfolio:theme'); } catch {}
  const theme = ['day', 'sunset', 'night', 'rain'].includes(saved)
    ? saved
    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');
  document.documentElement.dataset.theme = theme;
})();`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBootstrap }} /></head><body>{children}</body></html>;
}


