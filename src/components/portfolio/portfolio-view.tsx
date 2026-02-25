"use client";

import { CVData, TemplateId } from "@/types/cv";
import { getTemplate } from "@/lib/templates";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  ExternalLink,
} from "lucide-react";

interface PortfolioViewProps {
  cvData: CVData;
  templateId: TemplateId;
}

export default function PortfolioView({ cvData, templateId }: PortfolioViewProps) {
  const template = getTemplate(templateId);
  const colors = template?.colors || { primary: "#1a1a2e", secondary: "#16213e", accent: "#0f3460" };
  const { personalInfo, experiences, education, skills, projects, languages } = cvData;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <header
        className="px-6 py-16 text-center text-white md:py-24"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
        }}
      >
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold md:text-5xl">
            {personalInfo.fullName || "Your Name"}
          </h1>
          <p className="mt-3 text-xl opacity-90">
            {personalInfo.title || "Professional Title"}
          </p>
          {personalInfo.summary && (
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed opacity-80">
              {personalInfo.summary}
            </p>
          )}

          {/* Contact Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm opacity-80">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 hover:opacity-100"
              >
                <Mail className="h-4 w-4" />
                {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.website && (
              <a
                href={personalInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-100"
              >
                <Globe className="h-4 w-4" />
                Website
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-100"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-100"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Experience */}
        {experiences.length > 0 && (
          <section className="mb-12">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-lg bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: colors.primary }}>
                        {exp.position}
                      </h3>
                      <p style={{ color: colors.accent }}>{exp.company}</p>
                    </div>
                    <span className="whitespace-nowrap text-sm text-gray-500">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="mt-3 text-gray-600">{exp.description}</p>
                  )}
                  {exp.highlights.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-gray-600">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-12">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              Skills
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full px-4 py-2 text-sm font-medium"
                  style={{
                    backgroundColor: colors.accent + "15",
                    color: colors.primary,
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mb-12">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-lg bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold" style={{ color: colors.primary }}>
                      {proj.name}
                    </h3>
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-gray-600">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {proj.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-12">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-lg bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: colors.primary }}>
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </h3>
                      <p style={{ color: colors.accent }}>{edu.institution}</p>
                    </div>
                    <span className="whitespace-nowrap text-sm text-gray-500">
                      {edu.startDate} — {edu.endDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <section className="mb-12">
            <h2
              className="mb-6 text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              Languages
            </h2>
            <div className="flex flex-wrap gap-4">
              {languages.map((lang) => (
                <div
                  key={lang.id}
                  className="rounded-lg bg-white px-5 py-3 text-center shadow-sm"
                >
                  <p className="font-medium" style={{ color: colors.primary }}>
                    {lang.name}
                  </p>
                  <p className="mt-0.5 text-sm capitalize text-gray-500">
                    {lang.proficiency}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-8 text-center text-sm text-gray-400">
        <p>
          Built with{" "}
          <span className="underline">CVBuilder.ai</span>
        </p>
      </footer>
    </div>
  );
}
