"use client";

import { useEffect, useState, use } from "react";
import PortfolioView from "@/components/portfolio/portfolio-view";
import { CVData, TemplateId } from "@/types/cv";
import { Loader2 } from "lucide-react";

interface PortfolioPageProps {
  params: Promise<{ id: string }>;
}

interface PortfolioData {
  cvData: CVData;
  templateId: TemplateId;
}

export default function PortfolioPage({ params }: PortfolioPageProps) {
  const { id } = use(params);
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        // Try to load from localStorage first (for demo/local mode)
        const stored = localStorage.getItem(`portfolio-${id}`);
        if (stored) {
          const data = JSON.parse(stored);
          setPortfolio(data);
          setLoading(false);
          return;
        }

        // Fallback: try API
        const response = await fetch(`/api/publish?id=${id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            setPortfolio(data.portfolio);
            setLoading(false);
            return;
          }
        }

        setError("Portfolio not found. It may have expired or been removed.");
      } catch {
        setError("Failed to load portfolio.");
      } finally {
        setLoading(false);
      }
    };

    loadPortfolio();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-bold">Portfolio Not Found</h1>
          <p className="text-muted-foreground">
            {error || "This portfolio does not exist or has expired."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <PortfolioView cvData={portfolio.cvData} templateId={portfolio.templateId} />
  );
}
