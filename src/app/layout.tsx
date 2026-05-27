import type { Metadata } from 'next';
import { Playfair_Display, Lora, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-playfair',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-lora',
});

const timeless = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-timeless',
});

export const metadata: Metadata = {
  title: 'CreatorSpark — AI Content Engine for Creators',
  description:
    'Turn any niche into ten powerful content ideas and ready-to-use image prompts. The premium AI-powered content engine built for serious creators.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${lora.variable} ${timeless.variable} bg-luxury-black text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}