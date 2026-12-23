import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Lança Já: oferta, página de vendas e anúncios a partir de 10 perguntas',
  description:
    'Pra quem vai vender o primeiro produto, digital, físico ou serviço. Responda 10 perguntas e saia com a oferta, a página no ar e os anúncios pra Meta.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL_BASE || 'https://lanca-ja.vercel.app'),
};

export const viewport: Viewport = { themeColor: '#ffd93b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
