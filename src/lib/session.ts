"use client";

import { v4 as uuidv4 } from "uuid";
import { CVData, SessionData, DEFAULT_CV_DATA } from "@/types/cv";

const SESSION_KEY = "cv-builder-session";
const SESSION_ID_KEY = "cv-builder-session-id";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sessionId = localStorage.getItem(SESSION_ID_KEY);
  if (!sessionId) {
    sessionId = uuidv4();
    localStorage.setItem(SESSION_ID_KEY, sessionId);
  }
  return sessionId;
}

export function getSessionData(): SessionData {
  if (typeof window === "undefined") {
    return createDefaultSession();
  }

  const stored = localStorage.getItem(SESSION_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as SessionData;
    } catch {
      return createDefaultSession();
    }
  }
  return createDefaultSession();
}

export function saveSessionData(data: Partial<SessionData>): SessionData {
  const current = getSessionData();
  const updated: SessionData = {
    ...current,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
  return updated;
}

export function saveCVData(cvData: CVData): SessionData {
  return saveSessionData({ cvData });
}

export function saveSelectedTemplate(templateId: string): SessionData {
  return saveSessionData({ selectedTemplate: templateId });
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_ID_KEY);
}

function createDefaultSession(): SessionData {
  const id = getSessionId();
  return {
    id: id || uuidv4(),
    cvData: { ...DEFAULT_CV_DATA },
    selectedTemplate: "modern-minimal",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
