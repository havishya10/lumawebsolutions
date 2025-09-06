"use client";

import { useEffect } from "react";

interface CalendlyEmbedProps {
  url: string;
}

export function CalendlyEmbed({ url }: CalendlyEmbedProps) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Check if script is still on body before removing
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      className="calendly-inline-widget rounded-lg overflow-hidden bg-card border border-border"
      data-url={url}
      style={{ minWidth: '320px', height: '630px' }}
    >
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-dashed rounded-full animate-spin border-primary"></div>
      </div>
    </div>
  );
}
