"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import CVForm from "@/components/create/cv-form";
import CVPreview from "@/components/editor/cv-preview";
import TemplateGallery from "@/components/templates/template-gallery";
import AdBanner from "@/components/ads/ad-banner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CVData, DEFAULT_CV_DATA, TemplateId } from "@/types/cv";
import { getSessionData, saveCVData, saveSelectedTemplate } from "@/lib/session";
import { Eye, FileEdit, Layout, ArrowRight } from "lucide-react";

function getEditorInitialState(): { cvData: CVData; templateId: TemplateId } {
  if (typeof window === "undefined") {
    return { cvData: DEFAULT_CV_DATA, templateId: "modern-minimal" };
  }
  const session = getSessionData();
  return {
    cvData: session.cvData,
    templateId: (session.selectedTemplate as TemplateId) || "modern-minimal",
  };
}

export default function EditorPage() {
  const router = useRouter();
  const [cvData, setCvData] = useState<CVData>(() => getEditorInitialState().cvData);
  const [templateId, setTemplateId] = useState<TemplateId>(() => getEditorInitialState().templateId);
  const [activeTab, setActiveTab] = useState("edit");

  const handleChange = useCallback((data: CVData) => {
    setCvData(data);
    saveCVData(data);
  }, []);

  const handleTemplateChange = useCallback((id: TemplateId) => {
    setTemplateId(id);
    saveSelectedTemplate(id);
  }, []);

  const handleExport = useCallback(() => {
    saveCVData(cvData);
    saveSelectedTemplate(templateId);
    router.push("/result");
  }, [cvData, templateId, router]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Mobile tabs */}
      <div className="lg:hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4 w-full">
            <TabsTrigger value="edit" className="flex-1 gap-2">
              <FileEdit className="h-4 w-4" />
              Edit
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex-1 gap-2">
              <Eye className="h-4 w-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="template" className="flex-1 gap-2">
              <Layout className="h-4 w-4" />
              Template
            </TabsTrigger>
          </TabsList>

          <TabsContent value="edit">
            <CVForm data={cvData} onChange={handleChange} onNext={handleExport} />
          </TabsContent>

          <TabsContent value="preview">
            <div className="overflow-auto rounded-lg border bg-gray-100 p-4">
              <CVPreview cvData={cvData} templateId={templateId} />
            </div>
            <div className="mt-4 flex justify-end">
              <Button size="lg" className="gap-2" onClick={handleExport}>
                Export & Share
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="template">
            <TemplateGallery
              selectedTemplate={templateId}
              onSelect={handleTemplateChange}
              showNextButton={false}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Desktop layout */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-[1fr_1fr]">
        {/* Left: Edit Form */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Edit Your CV</h2>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => setActiveTab("template")}>
              <Layout className="h-4 w-4" />
              Change Template
            </Button>
          </div>

          {activeTab === "template" ? (
            <div>
              <TemplateGallery
                selectedTemplate={templateId}
                onSelect={handleTemplateChange}
                showNextButton={false}
              />
              <Button className="mt-4" onClick={() => setActiveTab("edit")}>
                Back to Editor
              </Button>
            </div>
          ) : (
            <CVForm data={cvData} onChange={handleChange} onNext={handleExport} />
          )}
        </div>

        {/* Right: Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Live Preview</h2>
            <Button size="lg" className="gap-2" onClick={handleExport}>
              Export & Share
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="sticky top-20 overflow-auto rounded-lg border bg-gray-100 p-4" style={{ maxHeight: "calc(100vh - 120px)" }}>
            <div className="origin-top-left scale-[0.6]" style={{ width: "166.67%" }}>
              <CVPreview cvData={cvData} templateId={templateId} />
            </div>
          </div>
        </div>
      </div>

      {/* Ad Banner */}
      <div className="mt-8">
        <AdBanner slot="footer" />
      </div>
    </div>
  );
}
