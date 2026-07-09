export interface Slide {
  slideNumber: number;
  title: string;
  bullets: string[];
  notes?: string;
}

export const academicReportMarkdown = `# CAPSTONE PROJECT TECHNICAL REPORT
## SMART RESUME ANALYZER WITH AI-BASED FEEDBACK

**Course:** Artificial Intelligence Capstone Project  
**Institution:** SkillOrbit AI & Software Engineering Program  
**Submission Date:** June 2026  
**Status:** Completed & Validated

---

### ABSTRACT
Modern recruitment workflows heavily leverage Applicant Tracking Systems (ATS) to filter and parse candidates before human evaluation. However, entry-level students often struggle to pass these automated screenings due to a lack of keyword optimization, poor structural formatting, and a failure to showcase metrics-driven project achievements. This report outlines the design, architecture, and implementation of **Smart Resume Analyzer with AI-Based Feedback**, a web-based, full-stack application that leverages advanced Natural Language Processing (NLP) via the Google Gemini 3.5 generative models. The application extracts text directly from resume documents (including PDF formats), performs role-based ATS keyword checking, evaluates structural integrity, maps skills gaps, and provides an interactive visual dashboard alongside step-by-step optimization recommendations.

---

### 1. INTRODUCTION & PROBLEM STATEMENT
#### 1.1 Background
The initial screening phase in corporate hiring is increasingly automated. According to research, over 98% of Fortune 500 companies utilize ATS software to screen and score resumes based on relevance, structure, and keyword density.
#### 1.2 The Problem
Students often enter the job market with technically sound skills but fail to secure interviews because their resumes:
1. Are formatted in structures that typical parser algorithms cannot parse.
2. Lack the specific role-based keywords used by recruiters during queries.
3. Fail to present project achievements using the "X-Y-Z" formula (e.g., *Accomplished [X], as measured by [Y], by doing [Z]*).
4. Do not contain essential contact elements or clearly demarcated sections.
#### 1.3 Project Objective
This capstone project aims to bridge this gap by building a robust web-based tool that:
- Seamlessly ingests resume files (PDF, TXT, or pasted text).
- Extracts and parses core resume metadata (Name, Email, Social links, Education, Projects).
- Computes granular scores for structural completeness and role relevance.
- Suggests missing high-impact keywords corresponding to selected industries (Data Analyst, Web Developer, AI Engineer, Cloud Engineer).
- Offers step-by-step actionable recommendations categorized by high, medium, and low priority.

---

### 2. SYSTEM ARCHITECTURE & IMPLEMENTATION
The application is structured as a full-stack, decoupled single-page application (SPA) with a secure backend proxy to enforce credential isolation and protect sensitive cognitive services.

\`\`\`
  [ Client Browser (React Single-Page App) ]
                     │  ▲
                     │  │  File Upload / Role Select
                     ▼  │  JSON Analysis Output
    [ Backend Server (Node.js & Express) ]
                     │  ▲
                     │  │  Secure API payload
                     ▼  │  Structured JSON Response
     [ Google Gemini 3.5 AI Cognitive Engine ]
\`\`\`

#### 2.1 Frontend layer (React.js + Tailwind CSS)
- **User Interface**: Designed with a clean "Swiss Modern" aesthetic, utilizing a Slate-slate high-contrast palette and negative space to optimize readability.
- **State Management**: React State hook manages resume upload lifecycle, processing animations, and parsed response payloads.
- **Visualization Engine**: Custom animated SVG gauges and progress meters visualize structural scores and ATS compatibility without heavy package dependencies.

#### 2.2 Backend layer (Node.js + Express)
- **Proxy Endpoints**: Prevents exposure of system secrets to the client. The \`/api/analyze\` route handles incoming payload processing.
- **Lazy Initialization**: Avoids server cold-start crashes by initializing the AI client upon receipt of the first API request.

#### 2.3 AI Cognitive Engine (Google Gemini 3.5)
- **Generative Parsing**: Utilizes **Gemini 3.5 Flash** for dual document structure extraction and semantic classification.
- **JSON Schema Constraints**: Enforces a strict, predictable JSON schema response from the model to guarantee frontend visualization stability.

---

### 3. TECHNICAL MODULES ANALYSIS
#### 3.1 Module 1: Resume Upload & Ingestion
The ingestion module supports multiple input modes:
- **Direct PDF Upload**: Files are converted to Base64 in the React client and streamed to the server. The server forwards the raw document bytes directly to the Gemini API, utilizing its native document understanding capability.
- **Manual Ingestion**: Enables plain-text parsing for non-standard formats or scratchpad edits.

#### 3.2 Module 2: Resume Score Analyzer
The resume is evaluated based on structural benchmarks:
- **Completeness Check**: Verifies presence of full name, email, phone, professional links (LinkedIn, GitHub), education section, and projects.
- **Formatting Scoring**: Rates layout separation and readability heuristics.

#### 3.3 Module 3: ATS Keyword Checker & Skill-Gap Analysis
The system contrasts resume tokens against standard ontology terms matching selected job profiles:
- **Web Developer**: React, TypeScript, JavaScript, REST APIs, responsive design, Node.js.
- **Data Analyst**: SQL, Python, Tableau, Power BI, Excel, statistics, ETL workflows.
- **AI Engineer**: PyTorch, TensorFlow, Machine Learning, NLP, LLMs, fine-tuning, vector databases.
- **Cloud Engineer**: AWS, Docker, Kubernetes, CI/CD, Terraform, Linux systems, networking.

#### 3.4 Module 4: Smart Feedback Engine
Generates prioritized suggestions. Each suggestion includes:
1. **Category**: Formatting, Keyword, Metric, or Completeness.
2. **Priority level**: High (blocking ATS parse), Medium (industry expectations), or Low (polishing).
3. **Issue Identified**: Clear description of the resume's shortfall.
4. **Fix Instructions**: Explicit examples of how to rewrite or reformat the content.

#### 3.5 Module 5: Interactive Visual Dashboard
Renders scores through interactive UI segments:
- **KPI Metrics**: Showcases overall, structural, and ATS score cards.
- **Detailed Accordions**: Allows deep dives into section-specific report cards.
- **Interactive Checklist**: Provides a checklist of missing skills and keywords with visual indicators showing what is already matched.

---

### 4. LEARNING OUTCOMES & DISCUSSIONS
Through completing this capstone project, several key competencies were acquired:
1. **Full-Stack Competency**: Linking a responsive client to an Express server with high-bandwidth base64 file payloads.
2. **Cognitive API Orchestration**: Applying structural constraints to natural language models, moving away from erratic unstructured text parsing.
3. **ATS Engineering Knowledge**: Gaining practical experience in resume screening heuristics, keyword optimization algorithms, and recruiters' screening workflows.
4. **User-Centered UX Design**: Formatting heavy tabular analysis reports into clear visual hierarchies, improving readability for students.

---

### 5. CONCLUSION
The developed **Smart Resume Analyzer** represents a robust, production-ready prototype that simulates real-world recruiter screening technologies. By combining full-stack web development with Google's state-of-the-art Gemini LLM, the application transforms a stressful job search activity into an intuitive, gamified improvement loop. Future improvements will include persistent user historical analytics, support for direct docx-to-pdf server-side converters, and real-time mock interview generators based on missing skills.
`;

export const presentationSlides: Slide[] = [
  {
    slideNumber: 1,
    title: "AI-Powered Smart Resume Analyzer",
    bullets: [
      "Sub-title: ATS Optimization & Cognitive Feedback Platform",
      "Course: Artificial Intelligence Capstone Project (SkillOrbit)",
      "Student Developer: [Your Name]",
      "Core Tech Stack: React, Express, Node.js, Tailwind CSS, Google Gemini 3.5"
    ],
    notes: "Welcome examiners and peers. Today I am presenting my Capstone project, an AI-powered Resume Analyzer designed to help students optimize their resumes for Applicant Tracking Systems using cutting-edge Generative AI."
  },
  {
    slideNumber: 2,
    title: "The Problem: The ATS Black Box",
    bullets: [
      "Over 98% of Fortune 500 companies use Applicant Tracking Systems (ATS) to screen resumes.",
      "Up to 75% of resumes are rejected by automated filters before reaching human eyes.",
      "Students struggle with: missing keywords, non-parseable layouts, and a lack of metrics-focused phrasing.",
      "Academic resumes are often structurally incomplete (e.g. missing GitHub link, contact errors)."
    ],
    notes: "The core problem is that corporate recruitment has scaled through automation, but students are still writing resumes using legacy standards. This leads to high rejection rates simply due to formatting and keyword omissions."
  },
  {
    slideNumber: 3,
    title: "Project Objective",
    bullets: [
      "Build an interactive web-based tool for resume assessment.",
      "Enable instant resume parsing of raw PDF and plain-text files.",
      "Calculate granular metrics (ATS alignment, Structure, Completeness).",
      "Identify skill gaps based on 4 industry domains + custom roles.",
      "Provide step-by-step optimization recommendations prioritized by impact."
    ],
    notes: "Our primary objective is to make resume screening completely transparent. By uploading a file and selecting a target role, students receive instant, actionable feedback mapping their exact skill gaps."
  },
  {
    slideNumber: 4,
    title: "System Architecture",
    bullets: [
      "Frontend: React + Tailwind CSS client offering a highly-polished 'Swiss Modern' responsive interface.",
      "Backend: Node.js Express server with secure API routing.",
      "AI Core: Google Gemini 3.5 Flash model utilized on the server side.",
      "Data Flow: Base64 PDF file streamed from frontend -> Express server -> Gemini direct document-to-schema extraction."
    ],
    notes: "The system is designed with secure full-stack boundaries. The client uploads the resume, which is serialized to base64. The Express backend acts as a secure controller, forwarding document bytes to the Gemini API while keeping credentials protected."
  },
  {
    slideNumber: 5,
    title: "Technical Modules (1 & 2)",
    bullets: [
      "Module 1: Resumes Upload & parsing - Supports both raw PDF uploads and text copy-pasting.",
      "Module 2: Resume Score Analyzer - Evaluates structural completeness (educations, projects, contacts) and yields a weighted global score out of 100."
    ],
    notes: "Module 1 reads the files. If it is a PDF, it leverages Gemini's native multi-modal capability to parse formatting and layout directly. Module 2 scores structural sections."
  },
  {
    slideNumber: 6,
    title: "Technical Modules (3 & 4)",
    bullets: [
      "Module 3: ATS Keyword Checker - Cross-matches resume content against standard industry competencies for developers, analyst, cloud, and AI roles.",
      "Module 4: Smart Feedback Engine - Groups recommendations by High, Medium, and Low priorities, linking an identified issue to an explicit code/text fix."
    ],
    notes: "Module 3 runs semantic ontology matching to list matched vs missing keywords. Module 4 generates a list of actionable instructions to fix formatting, keywords, and metrics."
  },
  {
    slideNumber: 7,
    title: "Module 5: Visual Report Dashboard",
    bullets: [
      "Granular score visualization utilizing animated custom SVG gauges.",
      "Section assessments categorized with colored status badges (Excellent, Needs Improvement).",
      "Interactive checklist for keyword matching.",
      "Extracted information viewport (what the ATS parsed) to verify reading accuracy."
    ],
    notes: "The final module outputs all data onto a visual, responsive cockpit. This helps the user quickly see which sections are weak and what keywords need to be sprinkled in."
  },
  {
    slideNumber: 8,
    title: "Key Learning Outcomes",
    bullets: [
      "Mastered Full-Stack React + Express server setup with custom build compilation.",
      "Integrated secure server-side AI calling via the @google/genai SDK.",
      "Acquired understanding of recruiter screening tools and ATS heuristics.",
      "Designed and coded elegant, high-contrast, fully responsive dashboards."
    ],
    notes: "Completing this project provided exposure to practical NLP techniques, custom visual UI development, and rigorous engineering practices required in HR technology today."
  },
  {
    slideNumber: 9,
    title: "Conclusion & Future Work",
    bullets: [
      "Successfully built a functional, production-ready AI Capstone prototype.",
      "Empowers students to optimize their technical profiles iteratively.",
      "Future roadmap: persistent progress tracking, AI interview simulator based on gaps, and automated DOCX formatting."
    ],
    notes: "In conclusion, the Smart Resume Analyzer succeeds in turning a passive screening process into an active feedback loop. Thank you, and I am happy to open the floor for any questions."
  }
];
