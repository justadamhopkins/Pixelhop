import { Archivo, Archivo_Black, Space_Grotesk } from 'next/font/google';

export const FONT_ARCHIVO_BLACK = Archivo_Black({
  display: 'swap',
  preload: true,
  variable: '--font-archivo-black',
  subsets: ['latin'],
  weight: '400',
});

export const FONT_SPACE_GROTESK = Space_Grotesk({
  display: 'swap',
  preload: true,
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export const FONT_ARCHIVO = Archivo({
  display: 'swap',
  preload: true,
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
});
