"use client";

import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Template } from "@/types/cv";

interface TemplateCardProps {
  template: Template;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function TemplateCard({ template, selected, onSelect }: TemplateCardProps) {
  return (
    <Card
      className={`group cursor-pointer overflow-hidden transition-all hover:shadow-lg ${
        selected ? "ring-2 ring-primary" : ""
      }`}
      onClick={() => onSelect(template.id)}
    >
      <CardContent className="p-0">
        {/* Template Preview */}
        <div
          className="relative flex h-64 items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${template.colors.primary}15, ${template.colors.accent}15)` }}
        >
          {/* Mini CV preview */}
          <div className="w-40 rounded-sm bg-white p-3 shadow-lg">
            <div
              className="mb-2 h-2 w-20 rounded-full"
              style={{ backgroundColor: template.colors.primary }}
            />
            <div
              className="mb-1 h-1.5 w-16 rounded-full"
              style={{ backgroundColor: template.colors.accent }}
            />
            <div className="mb-3 h-1 w-24 rounded-full bg-gray-200" />
            <div
              className="mb-2 h-0.5 w-full"
              style={{ backgroundColor: template.colors.accent + "40" }}
            />
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-gray-100" />
              <div className="h-1 w-4/5 rounded-full bg-gray-100" />
              <div className="h-1 w-3/5 rounded-full bg-gray-100" />
            </div>
            <div
              className="mb-2 mt-3 h-0.5 w-full"
              style={{ backgroundColor: template.colors.accent + "40" }}
            />
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-gray-100" />
              <div className="h-1 w-4/5 rounded-full bg-gray-100" />
            </div>
            <div className="mt-3 flex gap-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-3 rounded-sm px-2 text-[4px]"
                  style={{ backgroundColor: template.colors.accent + "20" }}
                />
              ))}
            </div>
          </div>

          {/* Selected indicator */}
          {selected && (
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
              <Check className="h-5 w-5" />
            </div>
          )}
        </div>

        {/* Template Info */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold">{template.name}</h3>
            <Badge variant="secondary" className="text-xs capitalize">
              {template.category}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{template.description}</p>

          {/* Color swatches */}
          <div className="mt-3 flex gap-2">
            {Object.values(template.colors).map((color, i) => (
              <div
                key={i}
                className="h-4 w-4 rounded-full border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
