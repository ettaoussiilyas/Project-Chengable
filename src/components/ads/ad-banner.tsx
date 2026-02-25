"use client";

import { useEffect, useRef } from "react";

interface AdBannerProps {
  slot: "sidebar" | "footer" | "interstitial" | "generation-buffer" | "success-page";
  className?: string;
}

export default function AdBanner({ slot, className = "" }: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // In production, this would load actual ad scripts
    // Carbon Ads, EthicalAds, Google AdSense, or Ezoic
  }, []);

  const sizeClasses: Record<string, string> = {
    sidebar: "w-full h-64",
    footer: "w-full h-24",
    interstitial: "w-full h-96",
    "generation-buffer": "w-full h-72",
    "success-page": "w-full h-48",
  };

  return (
    <div
      ref={adRef}
      className={`relative overflow-hidden rounded-lg border border-dashed border-muted-foreground/20 bg-muted/30 ${sizeClasses[slot]} ${className}`}
      data-ad-slot={slot}
    >
      <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground/50">
        <div className="text-xs font-medium uppercase tracking-wider">Advertisement</div>
        <div className="text-xs">
          {slot === "sidebar" && "Carbon Ads / EthicalAds"}
          {slot === "footer" && "Google AdSense"}
          {slot === "interstitial" && "Premium Ad Placement"}
          {slot === "generation-buffer" && "Video / Display Ad"}
          {slot === "success-page" && "Partner Offers"}
        </div>
        {/* 
          Production integration points:
          - Carbon Ads: <script async type="text/javascript" src="//cdn.carbonads.com/carbon.js?serve=..." id="_carbonads_js"></script>
          - EthicalAds: <div data-ea-publisher="..." data-ea-type="image"></div>
          - Google AdSense: <ins class="adsbygoogle" data-ad-client="..." data-ad-slot="..."></ins>
          - Ezoic: Ezoic placeholder div with data-ez-name attribute
        */}
      </div>
    </div>
  );
}
