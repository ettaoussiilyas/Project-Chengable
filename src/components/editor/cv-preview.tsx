"use client";

import { CVData, TemplateId } from "@/types/cv";
import { getTemplate } from "@/lib/templates";

interface CVPreviewProps {
  cvData: CVData;
  templateId: TemplateId;
}

export default function CVPreview({ cvData, templateId }: CVPreviewProps) {
  const template = getTemplate(templateId);
  const colors = template?.colors || { primary: "#1a1a2e", secondary: "#16213e", accent: "#0f3460" };
  const { personalInfo, experiences, education, skills, projects, languages } = cvData;

  return (
    <div
      className="mx-auto w-full max-w-[210mm] bg-white shadow-xl"
      style={{ minHeight: "297mm", fontFamily: "system-ui, sans-serif" }}
    >
      {/* Header */}
      <div
        className="px-8 py-6"
        style={{ borderBottom: `3px solid ${colors.accent}` }}
      >
        <h1
          className="text-3xl font-bold"
          style={{ color: colors.primary }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <p
          className="mt-1 text-lg"
          style={{ color: colors.accent }}
        >
          {personalInfo.title || "Professional Title"}
        </p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.github && <span>{personalInfo.github}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div>
            <h2
              className="mb-2 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div>
            <h2
              className="mb-3 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold" style={{ color: colors.primary }}>
                        {exp.position}
                      </h3>
                      <p className="text-sm" style={{ color: colors.accent }}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-xs text-gray-500">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="mt-1 text-sm text-gray-600">{exp.description}</p>
                  )}
                  {exp.highlights.length > 0 && (
                    <ul className="mt-1 space-y-0.5">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-sm text-gray-600">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2
              className="mb-3 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold" style={{ color: colors.primary }}>
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </h3>
                    <p className="text-sm" style={{ color: colors.accent }}>
                      {edu.institution}
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs text-gray-500">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h2
              className="mb-3 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-md px-3 py-1 text-sm"
                  style={{
                    backgroundColor: colors.accent + "15",
                    color: colors.primary,
                  }}
                >
                  {skill.name}
                  {skill.level !== "intermediate" && (
                    <span className="ml-1 text-xs text-gray-500">({skill.level})</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div>
            <h2
              className="mb-3 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-semibold" style={{ color: colors.primary }}>
                    {proj.name}
                    {proj.url && (
                      <span className="ml-2 text-xs font-normal text-gray-500">
                        {proj.url}
                      </span>
                    )}
                  </h3>
                  <p className="mt-0.5 text-sm text-gray-600">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {proj.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <h2
              className="mb-3 text-lg font-bold pb-1"
              style={{ color: colors.primary, borderBottom: `1px solid ${colors.accent}40` }}
            >
              Languages
            </h2>
            <div className="flex flex-wrap gap-4">
              {languages.map((lang) => (
                <div key={lang.id} className="text-sm">
                  <span className="font-medium" style={{ color: colors.primary }}>
                    {lang.name}
                  </span>
                  <span className="ml-1 text-gray-500">— {lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
