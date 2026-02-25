"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import TemplateGallery from "@/components/templates/template-gallery";
import AdBanner from "@/components/ads/ad-banner";
import { TemplateId } from "@/types/cv";
import { getSessionData, saveSelectedTemplate } from "@/lib/session";

function getInitialTemplate(): string {
  if (typeof window === "undefined") return "modern-minimal";
  return getSessionData().selectedTemplate;
}

export default function TemplatesPage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<string>(() => getInitialTemplate());

  const handleSelect = (id: TemplateId) => {
    setSelectedTemplate(id);
    saveSelectedTemplate(id);
  };

  const handleNext = () => {
    saveSelectedTemplate(selectedTemplate);
    router.push("/editor");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_250px]">
        <TemplateGallery
          selectedTemplate={selectedTemplate}
          onSelect={handleSelect}
          onNext={handleNext}
        />
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <AdBanner slot="sidebar" />
          </div>
        </div>
      </div>
    </div>
  );
}
