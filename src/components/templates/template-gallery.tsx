"use client";

import { useState } from "react";
import { TEMPLATES } from "@/lib/templates";
import { TemplateId } from "@/types/cv";
import TemplateCard from "./template-card";
import { Button } from "@/components/ui/button";

interface TemplateGalleryProps {
  selectedTemplate: string;
  onSelect: (id: TemplateId) => void;
  onNext?: () => void;
  showNextButton?: boolean;
}

export default function TemplateGallery({
  selectedTemplate,
  onSelect,
  onNext,
  showNextButton = true,
}: TemplateGalleryProps) {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "professional", "creative", "technical", "minimal"];

  const filteredTemplates =
    filter === "all" ? TEMPLATES : TEMPLATES.filter((t) => t.category === filter);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold md:text-3xl">Choose Your Template</h2>
        <p className="mt-2 text-muted-foreground">
          Select a template that matches your style. You can always switch later.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? "default" : "outline"}
            size="sm"
            className="capitalize"
            onClick={() => setFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Templates grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={selectedTemplate === template.id}
            onSelect={(id) => onSelect(id as TemplateId)}
          />
        ))}
      </div>

      {showNextButton && onNext && (
        <div className="flex justify-end">
          <Button size="lg" onClick={onNext}>
            Continue to Editor
          </Button>
        </div>
      )}
    </div>
  );
}
