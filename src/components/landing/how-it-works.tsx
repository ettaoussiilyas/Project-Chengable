"use client";

import { Upload, Palette, Download } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload or Fill",
    description:
      "Upload an existing CV for AI parsing, or fill in a simple form. Our AI guides you through the process.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Choose & Customize",
    description:
      "Select from our gallery of modern templates. Customize colors, adjust content, and preview in real-time.",
  },
  {
    icon: Download,
    step: "03",
    title: "Export & Share",
    description:
      "Download your CV as PDF or publish it as a web portfolio with a unique shareable URL.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Three simple steps to your professional CV. No account needed.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.step} className="relative text-center">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-gradient-to-r from-primary/40 to-primary/10 md:block" />
              )}

              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <step.icon className="h-10 w-10 text-primary" />
                <div className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {step.step}
                </div>
              </div>

              <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
