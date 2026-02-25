"use client";

import {
  Upload,
  Wand2,
  Layout,
  Download,
  Globe,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Upload,
    title: "Smart CV Upload",
    description:
      "Upload your existing CV (PDF or DOCX) and our AI will extract and structure all your information automatically.",
  },
  {
    icon: Wand2,
    title: "AI Content Optimizer",
    description:
      "Our AI enhances your descriptions, fixes grammar, and optimizes keywords to make your CV stand out.",
  },
  {
    icon: Layout,
    title: "Modern Templates",
    description:
      "Choose from 5+ professionally designed templates. Switch designs without losing any data.",
  },
  {
    icon: Download,
    title: "Instant PDF Export",
    description:
      "Download your polished CV as a high-quality PDF, ready to send to employers.",
  },
  {
    icon: Globe,
    title: "Web Portfolio",
    description:
      "Publish your portfolio as a beautiful web page with a unique URL you can share anywhere.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "From data to finished CV in under 60 seconds. No sign-up, no waiting, no friction.",
  },
];

export default function Features() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Everything You Need to Land Your Dream Job
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to help you create professional CVs and portfolios
            with zero effort.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-0 bg-background shadow-sm transition-all hover:shadow-md"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
