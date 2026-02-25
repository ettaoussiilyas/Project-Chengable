import { CVData, Experience, Education, Skill, Project, Language } from "@/types/cv";
import { v4 as uuidv4 } from "uuid";

interface ParsedCVResponse {
  success: boolean;
  data?: CVData;
  error?: string;
}

interface OptimizeResponse {
  success: boolean;
  optimizedText?: string;
  error?: string;
}

export async function parseCV(fileContent: string): Promise<ParsedCVResponse> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return simulateParsing(fileContent);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a CV parser. Extract structured data from the CV text provided.
Return a JSON object with this structure:
{
  "personalInfo": { "fullName": "", "email": "", "phone": "", "location": "", "title": "", "summary": "", "website": "", "linkedin": "", "github": "" },
  "experiences": [{ "company": "", "position": "", "startDate": "", "endDate": "", "current": false, "description": "", "highlights": [] }],
  "education": [{ "institution": "", "degree": "", "field": "", "startDate": "", "endDate": "", "description": "" }],
  "skills": [{ "name": "", "level": "intermediate", "category": "" }],
  "projects": [{ "name": "", "description": "", "url": "", "technologies": [], "highlights": [] }],
  "languages": [{ "name": "", "proficiency": "professional" }]
}
Return ONLY valid JSON, no markdown.`,
          },
          {
            role: "user",
            content: `Parse the following CV:\n\n${fileContent}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 3000,
      }),
    });

    if (!response.ok) {
      return simulateParsing(fileContent);
    }

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content;

    if (!content) {
      return simulateParsing(fileContent);
    }

    const parsed = JSON.parse(content);
    const cvData = addIds(parsed);

    return { success: true, data: cvData };
  } catch {
    return simulateParsing(fileContent);
  }
}

export async function optimizeContent(
  text: string,
  context: string
): Promise<OptimizeResponse> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return simulateOptimization(text);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a professional CV content optimizer. Improve the following ${context} text to be more impactful, professional, and keyword-rich. Keep it concise. Return ONLY the improved text, no explanations.`,
          },
          {
            role: "user",
            content: text,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      return simulateOptimization(text);
    }

    const result = await response.json();
    const optimizedText = result.choices?.[0]?.message?.content;

    return { success: true, optimizedText: optimizedText || text };
  } catch {
    return simulateOptimization(text);
  }
}

function simulateParsing(text: string): ParsedCVResponse {
  const lines = text.split("\n").filter((l) => l.trim());
  const name = lines[0] || "John Doe";
  const emailMatch = text.match(
    /[\w.-]+@[\w.-]+\.\w+/
  );
  const phoneMatch = text.match(
    /[\+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{7,}/
  );

  return {
    success: true,
    data: {
      personalInfo: {
        fullName: name.trim(),
        email: emailMatch ? emailMatch[0] : "",
        phone: phoneMatch ? phoneMatch[0] : "",
        location: "",
        title: lines[1]?.trim() || "Professional",
        summary:
          "Experienced professional with a strong background in delivering results. " +
          "Proven ability to work in fast-paced environments and collaborate with cross-functional teams.",
        website: "",
        linkedin: "",
        github: "",
      },
      experiences: [
        {
          id: uuidv4(),
          company: "Company Name",
          position: "Position Title",
          startDate: "2020-01",
          endDate: "",
          current: true,
          description:
            "Led key initiatives and delivered measurable results across multiple projects.",
          highlights: [
            "Delivered projects on time and within budget",
            "Collaborated with cross-functional teams",
          ],
        },
      ],
      education: [
        {
          id: uuidv4(),
          institution: "University",
          degree: "Bachelor's Degree",
          field: "Computer Science",
          startDate: "2016",
          endDate: "2020",
          description: "",
        },
      ],
      skills: [
        { id: uuidv4(), name: "JavaScript", level: "advanced", category: "Programming" },
        { id: uuidv4(), name: "React", level: "advanced", category: "Frontend" },
        { id: uuidv4(), name: "Node.js", level: "intermediate", category: "Backend" },
        { id: uuidv4(), name: "TypeScript", level: "advanced", category: "Programming" },
      ],
      projects: [],
      languages: [
        { id: uuidv4(), name: "English", proficiency: "professional" },
        { id: uuidv4(), name: "French", proficiency: "native" },
      ],
    },
  };
}

function simulateOptimization(text: string): OptimizeResponse {
  const improvements: Record<string, string> = {
    managed: "Spearheaded",
    worked: "Collaborated strategically",
    helped: "Facilitated",
    made: "Engineered",
    did: "Executed",
    responsible: "Accountable",
  };

  let optimized = text;
  for (const [word, replacement] of Object.entries(improvements)) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    optimized = optimized.replace(regex, replacement);
  }

  if (optimized === text) {
    optimized = text + " — delivering measurable impact and driving innovation.";
  }

  return { success: true, optimizedText: optimized };
}

function addIds(parsed: Partial<CVData>): CVData {
  return {
    personalInfo: parsed.personalInfo || {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      title: "",
      summary: "",
    },
    experiences: (parsed.experiences || []).map((e: Partial<Experience>) => ({
      ...e,
      id: uuidv4(),
      company: e.company || "",
      position: e.position || "",
      startDate: e.startDate || "",
      endDate: e.endDate || "",
      current: e.current || false,
      description: e.description || "",
      highlights: e.highlights || [],
    })),
    education: (parsed.education || []).map((e: Partial<Education>) => ({
      ...e,
      id: uuidv4(),
      institution: e.institution || "",
      degree: e.degree || "",
      field: e.field || "",
      startDate: e.startDate || "",
      endDate: e.endDate || "",
      description: e.description || "",
    })),
    skills: (parsed.skills || []).map((s: Partial<Skill>) => ({
      ...s,
      id: uuidv4(),
      name: s.name || "",
      level: s.level || "intermediate",
      category: s.category || "General",
    })),
    projects: (parsed.projects || []).map((p: Partial<Project>) => ({
      ...p,
      id: uuidv4(),
      name: p.name || "",
      description: p.description || "",
      technologies: p.technologies || [],
      highlights: p.highlights || [],
    })),
    languages: (parsed.languages || []).map((l: Partial<Language>) => ({
      ...l,
      id: uuidv4(),
      name: l.name || "",
      proficiency: l.proficiency || "professional",
    })),
  };
}
