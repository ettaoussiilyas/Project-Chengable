"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import CVUpload from "@/components/create/cv-upload";
import CVForm from "@/components/create/cv-form";
import AdBanner from "@/components/ads/ad-banner";
import { CVData, DEFAULT_CV_DATA } from "@/types/cv";
import { getSessionData, saveCVData } from "@/lib/session";

type Step = "upload" | "form";

function getInitialState(): { step: Step; cvData: CVData } {
  if (typeof window === "undefined") {
    return { step: "upload", cvData: DEFAULT_CV_DATA };
  }
  const session = getSessionData();
  if (session.cvData.personalInfo.fullName) {
    return { step: "form", cvData: session.cvData };
  }
  return { step: "upload", cvData: DEFAULT_CV_DATA };
}

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(() => getInitialState().step);
  const [cvData, setCvData] = useState<CVData>(() => getInitialState().cvData);

  const handleParsed = useCallback(
    (data: CVData) => {
      setCvData(data);
      saveCVData(data);
      setStep("form");
    },
    []
  );

  const handleSkip = useCallback(() => {
    setStep("form");
  }, []);

  const handleChange = useCallback((data: CVData) => {
    setCvData(data);
    saveCVData(data);
  }, []);

  const handleNext = useCallback(() => {
    saveCVData(cvData);
    router.push("/templates");
  }, [cvData, router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_250px]">
        <div>
          {step === "upload" && (
            <CVUpload onParsed={handleParsed} onSkip={handleSkip} />
          )}
          {step === "form" && (
            <CVForm data={cvData} onChange={handleChange} onNext={handleNext} />
          )}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <AdBanner slot="sidebar" />
          </div>
        </div>
      </div>
    </div>
  );
}
