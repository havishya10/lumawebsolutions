"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';

export type Theme = 'home' | 'services' | 'projects' | 'testimonials' | 'contact';

interface ColorThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ColorThemeContext = createContext<ColorThemeContextProps | undefined>(undefined);

export const ColorThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('home');

  return (
    <ColorThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ColorThemeContext.Provider>
  );
};

export const useColorTheme = () => {
  const context = useContext(ColorThemeContext);
  if (context === undefined) {
    throw new Error('useColorTheme must be used within a ColorThemeProvider');
  }
  return context;
};
