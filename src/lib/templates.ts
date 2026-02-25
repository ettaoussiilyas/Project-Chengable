import { Template, TemplateId } from "@/types/cv";

export const TEMPLATES: Template[] = [
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    description:
      "Clean, minimalist design with a focus on content. Perfect for tech professionals and designers.",
    thumbnail: "/templates/modern-minimal.svg",
    category: "minimal",
    colors: {
      primary: "#1a1a2e",
      secondary: "#16213e",
      accent: "#0f3460",
    },
  },
  {
    id: "professional-classic",
    name: "Professional Classic",
    description:
      "Traditional professional layout ideal for corporate and business roles.",
    thumbnail: "/templates/professional-classic.svg",
    category: "professional",
    colors: {
      primary: "#2c3e50",
      secondary: "#34495e",
      accent: "#2980b9",
    },
  },
  {
    id: "creative-bold",
    name: "Creative Bold",
    description:
      "Vibrant and eye-catching design for creative professionals and artists.",
    thumbnail: "/templates/creative-bold.svg",
    category: "creative",
    colors: {
      primary: "#6c5ce7",
      secondary: "#a29bfe",
      accent: "#fd79a8",
    },
  },
  {
    id: "tech-developer",
    name: "Tech Developer",
    description:
      "Developer-focused template with code-inspired design elements.",
    thumbnail: "/templates/tech-developer.svg",
    category: "technical",
    colors: {
      primary: "#0d1117",
      secondary: "#161b22",
      accent: "#58a6ff",
    },
  },
  {
    id: "elegant-serif",
    name: "Elegant Serif",
    description:
      "Sophisticated typography-driven design for executive and academic roles.",
    thumbnail: "/templates/elegant-serif.svg",
    category: "professional",
    colors: {
      primary: "#2d3436",
      secondary: "#636e72",
      accent: "#d63031",
    },
  },
];

export function getTemplate(id: TemplateId): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
