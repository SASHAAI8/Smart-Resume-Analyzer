export interface ParsedInfo {
  name: string;
  email: string;
  phone: string;
  links: string[];
  education: string[];
  experienceHighlights: string[];
}

export interface SectionAssessment {
  name: string;
  score: number;
  status: string; // Excellent, Good, Needs Improvement, Critical
  feedback: string;
}

export interface AtsAnalysis {
  matchedKeywords: string[];
  missingKeywords: string[];
  atsCompatibilityFeedback: string;
}

export interface SkillItem {
  skill: string;
  type: string; // hard or soft
  status: string; // matched or missing
  importance: string; // high or medium
}

export interface SuggestionItem {
  category: string; // Formatting, Keyword, Metric, Section completeness
  priority: string; // High, Medium, Low
  issue: string;
  fix: string;
}

export interface AnalysisResponse {
  score: number;
  structureScore: number;
  atsScore: number;
  parsedInfo: ParsedInfo;
  sections: SectionAssessment[];
  atsAnalysis: AtsAnalysis;
  skillsAnalysis: SkillItem[];
  suggestions: SuggestionItem[];
}

export type JobRole = "Web Developer" | "Data Analyst" | "AI Engineer" | "Cloud Engineer" | "Custom";
