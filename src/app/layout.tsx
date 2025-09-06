import type { Metadata } from 'next';
import './globals.css';
import { ColorThemeProvider } from '@/context/ColorThemeContext';
import { AppBody } from '@/components/layout/app-body';

export const metadata: Metadata = {
  title: 'Luma Solutions | Innovative Web Development',
  description: 'Luma Solutions is a modern web development agency specializing in creating beautiful, functional, and sleek websites.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <ColorThemeProvider>
        <AppBody>{children}</AppBody>
      </ColorThemeProvider>
    </html>
  );
}
