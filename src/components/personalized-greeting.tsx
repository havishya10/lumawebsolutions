"use client";

import { useState, useEffect } from 'react';
import { personalizedGreetings } from '@/ai/flows/personalized-greetings';

export function PersonalizedGreeting() {
  const [greeting, setGreeting] = useState<string | null>(null);

  useEffect(() => {
    const fetchGreeting = async () => {
      try {
        // Check if user is a returning visitor (simple implementation using localStorage)
        const isReturning = localStorage.getItem('luma-visited') === 'true';
        if (!isReturning) {
          localStorage.setItem('luma-visited', 'true');
        }

        // Get referral source
        const referrer = document.referrer;
        
        const result = await personalizedGreetings({
          isReturningVisitor: isReturning,
          referralSource: referrer,
        });

        setGreeting(result.greeting);
      } catch (error) {
        console.error("Failed to get personalized greeting:", error);
        // Fallback greeting
        setGreeting("Welcome to Luma Solutions");
      }
    };

    fetchGreeting();
  }, []);

  if (!greeting) {
    return <div className="h-7 w-64 mx-auto bg-muted/20 animate-pulse rounded-md" />;
  }

  return <p className="text-lg text-accent font-medium">{greeting}</p>;
}
