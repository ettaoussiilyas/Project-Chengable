import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { CVData, TemplateId } from "@/types/cv";

const TEMPLATE_COLORS: Record<TemplateId, { primary: string; secondary: string; accent: string }> = {
  "modern-minimal": { primary: "#1a1a2e", secondary: "#16213e", accent: "#0f3460" },
  "professional-classic": { primary: "#2c3e50", secondary: "#34495e", accent: "#2980b9" },
  "creative-bold": { primary: "#6c5ce7", secondary: "#a29bfe", accent: "#fd79a8" },
  "tech-developer": { primary: "#0d1117", secondary: "#161b22", accent: "#58a6ff" },
  "elegant-serif": { primary: "#2d3436", secondary: "#636e72", accent: "#d63031" },
};

function createStyles(templateId: TemplateId) {
  const colors = TEMPLATE_COLORS[templateId];

  return StyleSheet.create({
    page: {
      padding: 40,
      fontFamily: "Helvetica",
      fontSize: 10,
      color: "#333",
    },
    header: {
      marginBottom: 20,
      borderBottom: `2px solid ${colors.accent}`,
      paddingBottom: 15,
    },
    name: {
      fontSize: 24,
      fontWeight: "bold",
      color: colors.primary,
      marginBottom: 4,
    },
    title: {
      fontSize: 14,
      color: colors.accent,
      marginBottom: 8,
    },
    contactRow: {
      flexDirection: "row",
      gap: 15,
      fontSize: 9,
      color: "#666",
    },
    contactItem: {
      fontSize: 9,
    },
    summary: {
      marginBottom: 15,
      lineHeight: 1.5,
      color: "#555",
    },
    section: {
      marginBottom: 15,
    },
    sectionTitle: {
      fontSize: 13,
      fontWeight: "bold",
      color: colors.primary,
      borderBottom: `1px solid ${colors.accent}`,
      paddingBottom: 4,
      marginBottom: 10,
    },
    experienceItem: {
      marginBottom: 10,
    },
    expHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 3,
    },
    expPosition: {
      fontSize: 11,
      fontWeight: "bold",
      color: colors.primary,
    },
    expDate: {
      fontSize: 9,
      color: "#888",
    },
    expCompany: {
      fontSize: 10,
      color: colors.accent,
      marginBottom: 3,
    },
    expDescription: {
      fontSize: 9,
      lineHeight: 1.4,
      color: "#555",
    },
    highlight: {
      fontSize: 9,
      marginLeft: 10,
      color: "#555",
      marginBottom: 2,
    },
    eduItem: {
      marginBottom: 8,
    },
    eduHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    eduDegree: {
      fontSize: 11,
      fontWeight: "bold",
      color: colors.primary,
    },
    eduInstitution: {
      fontSize: 10,
      color: colors.accent,
    },
    skillsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 6,
    },
    skillBadge: {
      backgroundColor: colors.accent + "20",
      color: colors.primary,
      padding: "3 8",
      borderRadius: 3,
      fontSize: 9,
    },
    projectItem: {
      marginBottom: 8,
    },
    projectName: {
      fontSize: 11,
      fontWeight: "bold",
      color: colors.primary,
    },
    projectDesc: {
      fontSize: 9,
      color: "#555",
      lineHeight: 1.4,
    },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 4,
    },
    languageName: {
      fontSize: 10,
      color: colors.primary,
    },
    languageLevel: {
      fontSize: 9,
      color: "#888",
    },
  });
}

interface PDFDocumentProps {
  cvData: CVData;
  templateId: TemplateId;
}

function PDFDocument({ cvData, templateId }: PDFDocumentProps) {
  const styles = createStyles(templateId);
  const { personalInfo, experiences, education, skills, projects, languages } = cvData;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || "Your Name"}</Text>
          <Text style={styles.title}>{personalInfo.title || "Professional Title"}</Text>
          <View style={styles.contactRow}>
            {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text style={styles.contactItem}>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text style={styles.contactItem}>{personalInfo.location}</Text>}
            {personalInfo.website && <Text style={styles.contactItem}>{personalInfo.website}</Text>}
          </View>
        </View>

        {/* Summary */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summary}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <View style={styles.expHeader}>
                  <Text style={styles.expPosition}>{exp.position}</Text>
                  <Text style={styles.expDate}>
                    {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                  </Text>
                </View>
                <Text style={styles.expCompany}>{exp.company}</Text>
                {exp.description && <Text style={styles.expDescription}>{exp.description}</Text>}
                {exp.highlights.map((h, i) => (
                  <Text key={i} style={styles.highlight}>
                    • {h}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.eduItem}>
                <View style={styles.eduHeader}>
                  <Text style={styles.eduDegree}>
                    {edu.degree} in {edu.field}
                  </Text>
                  <Text style={styles.expDate}>
                    {edu.startDate} — {edu.endDate}
                  </Text>
                </View>
                <Text style={styles.eduInstitution}>{edu.institution}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsContainer}>
              {skills.map((skill) => (
                <Text key={skill.id} style={styles.skillBadge}>
                  {skill.name}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={styles.projectItem}>
                <Text style={styles.projectName}>{proj.name}</Text>
                <Text style={styles.projectDesc}>{proj.description}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            {languages.map((lang) => (
              <View key={lang.id} style={styles.languageRow}>
                <Text style={styles.languageName}>{lang.name}</Text>
                <Text style={styles.languageLevel}>{lang.proficiency}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}

export function createPDFDocument(cvData: CVData, templateId: TemplateId) {
  return <PDFDocument cvData={cvData} templateId={templateId} />;
}

export default PDFDocument;
