"use client";

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { useColorTheme } from '@/context/ColorThemeContext';

export function AppBody({ children }: { children: ReactNode }) {
  const { theme } = useColorTheme();
  return (
    <body
      data-theme={theme}
      className={cn("font-body antialiased min-h-screen flex flex-col")}
    >
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
      <Toaster />
    </body>
  )
}
