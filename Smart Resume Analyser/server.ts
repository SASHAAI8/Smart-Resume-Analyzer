import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload size to handle base64-encoded PDF files
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb", extended: true }));

// Lazy initializer for Gemini Client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please verify your settings in the Secrets tab.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API endpoint for resume analysis
app.post("/api/analyze", async (req, res) => {
  try {
    const { fileData, mimeType, resumeText, jobRole } = req.body;

    if (!jobRole) {
      return res.status(400).json({ error: "Target job role is required" });
    }

    if (!fileData && !resumeText) {
      return res.status(400).json({ error: "Either a resume file or text content is required" });
    }

    const ai = getAiClient();

    // Prepare the parts to send to Gemini
    const parts: any[] = [];

    if (fileData && mimeType) {
      parts.push({
        inlineData: {
          data: fileData, // Base64 string from frontend
          mimeType: mimeType,
        },
      });
    }

    if (resumeText) {
      parts.push({
        text: `Resume Text:\n${resumeText}`,
      });
    }

    parts.push({
      text: `Analyze this resume in detail for the target job role: "${jobRole}".
Determine ATS compatibility based on industry standards for this specific role. Identify missing keywords, matched keywords, structural scores, education details, skills, and projects, and generate actionable feedback. Return the response strictly matching the schema layout provided.`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: parts,
      config: {
        systemInstruction: `You are an expert ATS (Applicant Tracking System) parser and an elite technical recruiter with years of experience screening resumes for major tech companies.
Your feedback must be professional, objective, and highly actionable. Avoid generic praise.
When grading structure, look for contact details, clear section splits, and formatting clarity.
When checking keywords, look for standard skills and technologies associated with the selected job role. For example:
- Web Developer: React, TypeScript, JavaScript, CSS, HTML, Node.js, REST APIs, Git, responsive design, state management.
- Data Analyst: SQL, Python, R, Tableau, Power BI, Excel, statistics, data cleaning, ETL, pandas.
- AI Engineer: Python, PyTorch, TensorFlow, Machine Learning, NLP, LLMs, fine-tuning, vector databases, git, data processing.
- Cloud Engineer: AWS, Azure, GCP, Docker, Kubernetes, CI/CD, Terraform, Linux, networking, cloud security.

Provide constructive criticisms and detailed issues and fixes.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: "Overall resume score out of 100",
            },
            structureScore: {
              type: Type.INTEGER,
              description: "Structural/formatting score out of 100",
            },
            atsScore: {
              type: Type.INTEGER,
              description: "ATS keywords/requirements compatibility score out of 100",
            },
            parsedInfo: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Candidate's extracted full name" },
                email: { type: Type.STRING, description: "Extracted email address" },
                phone: { type: Type.STRING, description: "Extracted phone number" },
                links: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Extracted social/professional links (GitHub, LinkedIn, Portfolio, etc.)",
                },
                education: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Extracted degrees, universities, or graduation dates",
                },
                experienceHighlights: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Brief summary of key positions, roles, or project milestones",
                },
              },
              required: ["name", "email", "phone", "links", "education", "experienceHighlights"],
            },
            sections: {
              type: Type.ARRAY,
              description: "Assessments for individual sections of the resume",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Section name (e.g., Structure, Skills, Projects, Education, Contact)" },
                  score: { type: Type.INTEGER, description: "Section score out of 100" },
                  status: { type: Type.STRING, description: "Excellent, Good, Needs Improvement, or Critical" },
                  feedback: { type: Type.STRING, description: "Specific comments regarding what is present or missing" },
                },
                required: ["name", "score", "status", "feedback"],
              },
            },
            atsAnalysis: {
              type: Type.OBJECT,
              properties: {
                matchedKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Keywords found in the resume that match the job role",
                },
                missingKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Critical keywords missing but highly expected for the job role",
                },
                atsCompatibilityFeedback: {
                  type: Type.STRING,
                  description: "Expert commentary on how the resume aligns with ATS scanning requirements",
                },
              },
              required: ["matchedKeywords", "missingKeywords", "atsCompatibilityFeedback"],
            },
            skillsAnalysis: {
              type: Type.ARRAY,
              description: "Detailed breakdown of technical (hard) and professional (soft) skills found or needed",
              items: {
                type: Type.OBJECT,
                properties: {
                  skill: { type: Type.STRING },
                  type: { type: Type.STRING, description: "hard or soft" },
                  status: { type: Type.STRING, description: "matched or missing" },
                  importance: { type: Type.STRING, description: "high or medium" },
                },
                required: ["skill", "type", "status", "importance"],
              },
            },
            suggestions: {
              type: Type.ARRAY,
              description: "Detailed step-by-step suggestions with prioritized actions",
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING, description: "Formatting, Keyword, Metric, or Section completeness" },
                  priority: { type: Type.STRING, description: "High, Medium, or Low" },
                  issue: { type: Type.STRING, description: "What is currently wrong or missing" },
                  fix: { type: Type.STRING, description: "The specific instruction on how to fix this issue" },
                },
                required: ["category", "priority", "issue", "fix"],
              },
            },
          },
          required: ["score", "structureScore", "atsScore", "parsedInfo", "sections", "atsAnalysis", "skillsAnalysis", "suggestions"],
        },
      },
    });

    const parsedResponse = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedResponse);
  } catch (error: any) {
    console.error("Resume analysis error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during resume analysis" });
  }
});

// Configure Vite middleware or serve static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
