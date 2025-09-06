"use client";

import { useRef, useEffect, ReactNode } from 'react';
import { useColorTheme, Theme } from '@/context/ColorThemeContext';

interface SectionWrapperProps {
  id: string;
  theme: Theme;
  children: ReactNode;
}

export function SectionWrapper({ id, theme, children }: SectionWrapperProps) {
  const { setTheme } = useColorTheme();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTheme(theme);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.4, // Trigger when 40% of the section is visible
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [theme, setTheme]);

  return (
    <div id={id} ref={sectionRef}>
      {children}
    </div>
  );
}
