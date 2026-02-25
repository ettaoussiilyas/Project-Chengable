"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  Globe,
  Loader2,
  CheckCircle2,
  Copy,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import CVPreview from "@/components/editor/cv-preview";
import AdBanner from "@/components/ads/ad-banner";
import { CVData, DEFAULT_CV_DATA, TemplateId } from "@/types/cv";
import { getSessionData, saveSessionData } from "@/lib/session";
import { generatePDFBlob, downloadBlob } from "@/lib/pdf";

export default function ResultPage() {
  const router = useRouter();
  const [cvData, setCvData] = useState<CVData>(DEFAULT_CV_DATA);
  const [templateId, setTemplateId] = useState<TemplateId>("modern-minimal");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [showGenerationAd, setShowGenerationAd] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const session = getSessionData();
    setCvData(session.cvData);
    setTemplateId(session.selectedTemplate as TemplateId);
    if (session.portfolioId) {
      setPublishedUrl(`${window.location.origin}/portfolio/${session.portfolioId}`);
    }
  }, []);

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true);
    setShowGenerationAd(true);
    setGenerationProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 300);

    try {
      const blob = await generatePDFBlob(cvData, templateId);
      const filename = `${cvData.personalInfo.fullName || "cv"}-resume.pdf`.replace(
        /\s+/g,
        "-"
      );
      downloadBlob(blob, filename);
      setGenerationProgress(100);
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("PDF generation failed. Please try again.");
    } finally {
      clearInterval(interval);
      setIsGeneratingPDF(false);
      setTimeout(() => setShowGenerationAd(false), 2000);
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);

    try {
      const response = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvData, templateId }),
      });

      const result = await response.json();

      if (result.success && result.portfolioId) {
        const url = `${window.location.origin}/portfolio/${result.portfolioId}`;
        setPublishedUrl(url);
        saveSessionData({ portfolioId: result.portfolioId });
      }
    } catch {
      alert("Publishing failed. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  const copyUrl = () => {
    if (publishedUrl) {
      navigator.clipboard.writeText(publishedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" className="gap-2" onClick={() => router.push("/editor")}>
          <ArrowLeft className="h-4 w-4" />
          Back to Editor
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Preview */}
        <div>
          <h2 className="mb-4 text-2xl font-bold">Your CV is Ready!</h2>
          <div className="overflow-auto rounded-lg border bg-gray-100 p-4">
            <div className="origin-top-left scale-75" style={{ width: "133.33%" }}>
              <CVPreview cvData={cvData} templateId={templateId} />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-6">
          {/* Generation Ad / Progress */}
          {showGenerationAd && (
            <Card>
              <CardContent className="p-6">
                <Progress value={generationProgress} className="mb-4" />
                <p className="mb-4 text-center text-sm text-muted-foreground">
                  {generationProgress < 100
                    ? "Generating your PDF..."
                    : "PDF Ready!"}
                </p>
                <AdBanner slot="generation-buffer" />
              </CardContent>
            </Card>
          )}

          {/* Download PDF */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Download PDF
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Download your CV as a high-quality PDF file, ready to send to employers.
              </p>
              <Button
                className="w-full gap-2"
                size="lg"
                onClick={handleDownloadPDF}
                disabled={isGeneratingPDF}
              >
                {isGeneratingPDF ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download PDF
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Publish Online */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Publish Online
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Publish your portfolio as a web page with a unique URL you can share.
              </p>

              {publishedUrl ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 rounded-lg border bg-muted/50 p-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" />
                    <span className="flex-1 truncate text-sm">{publishedUrl}</span>
                    <Button variant="ghost" size="sm" onClick={copyUrl}>
                      {copied ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => window.open(publishedUrl, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Portfolio
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={handlePublish}
                      disabled={isPublishing}
                    >
                      {isPublishing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Globe className="h-4 w-4" />
                      )}
                      Update
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  size="lg"
                  onClick={handlePublish}
                  disabled={isPublishing}
                >
                  {isPublishing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <Globe className="h-4 w-4" />
                      Publish as Web Portfolio
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Success Ad */}
          <AdBanner slot="success-page" />
        </div>
      </div>
    </div>
  );
}
