import React, { useState } from "react";
import Header from "./components/Header";
import AnalysisForm from "./components/AnalysisForm";
import Dashboard from "./components/Dashboard";
import Deliverables from "./components/Deliverables";
import { AnalysisResponse, JobRole } from "./types";
import { AlertCircle, FileText, CheckCircle2, Award, Sparkles, BookOpen } from "lucide-react";

export default function App() {
  // Input states
  const [jobRole, setJobRole] = useState<JobRole>("Web Developer");
  const [customRole, setCustomRole] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // App states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  // Active sub-view tab inside dashboard
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result as string;
        const base64Data = base64String.split(",")[1];
        resolve(base64Data);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  // Submit for analysis
  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const finalRole = jobRole === "Custom" ? customRole : jobRole;
    if (!finalRole.trim()) {
      setError("Please select or enter a valid target job role.");
      setLoading(false);
      return;
    }

    try {
      let fileData = "";
      let mimeType = "";

      if (file) {
        fileData = await fileToBase64(file);
        mimeType = file.type || "application/pdf";
      }

      if (!fileData && !resumeText.trim()) {
        setError("Please either upload a resume file or paste your resume plain text.");
        setLoading(false);
        return;
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileData,
          mimeType,
          resumeText: resumeText || undefined,
          jobRole: finalRole,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || `Server responded with status ${response.status}`);
      }

      const data: AnalysisResponse = await response.json();
      setResult(data);
      setActiveTab("overview");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while analyzing the resume. Please check your Gemini API configuration or try again.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-seed sample contents for testing
  const handlePreSeedSample = (role: JobRole) => {
    setJobRole(role);
    setFile(null);
    let sampleText = "";
    if (role === "Web Developer") {
      sampleText = `John Doe\nEmail: john.doe@email.com | Phone: +1-555-0199\nLinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe\n\nOBJECTIVE\nAmbitious junior developer eager to build frontend Web applications.\n\nEDUCATION\nBachelor of Science in Computer Science - University of Tech (Graduation: May 2026)\n\nSKILLS\nHTML, CSS, JavaScript, Basic React, Git, Visual Studio Code.\n\nPROJECTS\nPersonal Portfolio Website\n- Built simple website using HTML and CSS.\n- Hosted on Netlify.`;
    } else if (role === "Data Analyst") {
      sampleText = `Jane Smith\nEmail: janesmith@email.com\nLinkedIn: linkedin.com/in/janesmith\n\nEDUCATION\nB.Sc. in Mathematics - State College (2025)\n\nEXPERIENCE & PROJECTS\nExcel Dashboard Project\n- Built simple charts for sales data.\n- Cleaned columns in spreadsheet.\n\nSKILLS\nMicrosoft Excel, Basic SQL, Written Communication.`;
    } else if (role === "AI Engineer") {
      sampleText = `Alex Rivera\nEmail: alexrivera@email.com\n\nEDUCATION\nB.Tech in Information Technology (2026)\n\nPROJECTS\nSimple Chatbot\n- Made a basic rule-based Python script that greets users.\n\nSKILLS\nPython, NLP concepts, Machine Learning overview.`;
    } else {
      sampleText = `Sam Wilson\nEmail: sam.wilson@email.com\n\nEDUCATION\nB.S. in Computer Engineering (2025)\n\nSKILLS\nLinux, AWS console, Basic scripting.`;
    }
    setResumeText(sampleText);
    setError(null);
  };

  // Pre-load static assessment data for previewing without executing the LLM
  const handleLoadDemoResult = () => {
    setResult({
      score: 75,
      structureScore: 82,
      atsScore: 68,
      parsedInfo: {
        name: "Alex Rivera (Demo Resume)",
        email: "alexrivera@email.com",
        phone: "+1-555-0123",
        links: ["linkedin.com/in/alexrivera", "github.com/alexrivera"],
        education: ["Bachelor of Technology in Information Technology (Expected 2026)"],
        experienceHighlights: ["Simple Chatbot: Created interactive rule-based Python application"]
      },
      sections: [
        { name: "Resume Structure", score: 85, status: "Excellent", feedback: "Clear structural sections with robust phone, email, and social link patterns present." },
        { name: "Skills Section", score: 65, status: "Needs Improvement", feedback: "Contains entry-level technical skills but lacks contemporary cloud frameworks matching the professional expectations of high-scale systems." },
        { name: "Education Details", score: 100, status: "Excellent", feedback: "University name, tech degree, and graduation timeline successfully mapped." },
        { name: "Projects Section", score: 50, status: "Critical", feedback: "The project descriptions are descriptive but fail to incorporate quantitative metrics or measurable business outcomes." }
      ],
      atsAnalysis: {
        matchedKeywords: ["Python", "NLP Concepts", "Machine Learning", "Git"],
        missingKeywords: ["PyTorch", "TensorFlow", "Large Language Models (LLMs)", "Vector Databases", "Fine-Tuning", "Transformers"],
        atsCompatibilityFeedback: "The resume parses cleanly for standard categories, but misses modern machine learning framework keywords. This causes standard industry filters to downrank the profile."
      },
      skillsAnalysis: [
        { skill: "Python", type: "hard", status: "matched", importance: "high" },
        { skill: "NLP Concepts", type: "hard", status: "matched", importance: "medium" },
        { skill: "Machine Learning", type: "hard", status: "matched", importance: "high" },
        { skill: "PyTorch", type: "hard", status: "missing", importance: "high" },
        { skill: "TensorFlow", type: "hard", status: "missing", importance: "medium" },
        { skill: "Vector Databases", type: "hard", status: "missing", importance: "high" }
      ],
      suggestions: [
        { category: "Keyword", priority: "High", issue: "Modern generative AI terminology is absent.", fix: "Add PyTorch, Large Language Models (LLMs), and Vector Databases to your technical competencies matrix." },
        { category: "Metric", priority: "Medium", issue: "Achievements are entirely qualitative without any numeric impact indicators.", fix: "Incorporate performance metrics: 'Optimized rule execution speed by 25% using dynamic caching' or 'Tested system with over 50 real-world queries'." }
      ]
    });
    setActiveTab("overview");
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] pb-16 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Core Product Welcome Banner */}
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md mb-8 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 bg-[radial-gradient(circle_at_right,rgba(255,255,255,0.3),transparent)] hidden md:block" />
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
              Optimize Resumes for Modern Technical Screening
            </h1>
            <p className="text-indigo-200/90 text-xs sm:text-sm leading-relaxed mb-4">
              Upload PDF documents or paste text to perform automated ATS checks, structural parsing, skill gap mapping, and professional resume grade optimization.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <span className="flex items-center space-x-1 px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold text-indigo-100 backdrop-blur-sm border border-white/5">
                <Award className="h-3 w-3 text-yellow-400" />
                <span>Standard ATS Rubrics</span>
              </span>
              <span className="flex items-center space-x-1 px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold text-indigo-100 backdrop-blur-sm border border-white/5">
                <Sparkles className="h-3 w-3 text-indigo-300" />
                <span>Dual Parsing Logic</span>
              </span>
            </div>
          </div>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-start space-x-3 shadow-sm animate-fade-in">
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-bold text-rose-950">Analysis Incomplete</h3>
              <p className="mt-1 text-rose-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left column (Form) */}
          <div className="lg:col-span-5 space-y-6">
            <AnalysisForm
              jobRole={jobRole}
              setJobRole={setJobRole}
              customRole={customRole}
              setCustomRole={setCustomRole}
              resumeText={resumeText}
              setResumeText={setResumeText}
              file={file}
              setFile={setFile}
              isDragging={isDragging}
              setIsDragging={setIsDragging}
              loading={loading}
              onSubmit={handleAnalyze}
              onPreSeed={handlePreSeedSample}
            />

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Assessment Criteria Weights</span>
              <ul className="space-y-2 text-xs font-semibold text-slate-600">
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span>ATS Industry Keyword Match</span>
                  <span className="text-slate-900 font-bold">35%</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span>Formatting & structural completeness</span>
                  <span className="text-slate-900 font-bold">30%</span>
                </li>
                <li className="flex justify-between py-1">
                  <span>Actionable metrics & project metrics</span>
                  <span className="text-slate-900 font-bold">35%</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column (Results / Loading / Empty Dashboard) */}
          <div className="lg:col-span-7">
            {loading ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-6 shadow-sm min-h-[450px] flex flex-col justify-center items-center">
                <div className="relative">
                  <div className="h-14 w-14 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
                  <Sparkles className="h-5 w-5 text-indigo-500 absolute top-4 left-4 animate-bounce" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-800">Reviewing Document Content</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                    Analyzing target: {jobRole === "Custom" ? customRole : jobRole}
                  </p>
                </div>
                <div className="max-w-md w-full text-left bg-slate-50/50 rounded-xl p-4 border border-slate-200 font-mono text-[10px] text-slate-500 space-y-1">
                  <p className="flex items-center space-x-2 text-emerald-600 font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>[OK] Reading serialized base64 file data...</span>
                  </p>
                  <p className="flex items-center space-x-2 text-indigo-600 font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
                    <span>[OK] Commencing parsing using Gemini 3.5-Flash...</span>
                  </p>
                  <p className="text-slate-400">⚡ Benchmarking candidate experience matrices...</p>
                  <p className="text-slate-400">⚡ Correlating section metrics with target weights...</p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                <Dashboard
                  result={result}
                  jobRole={jobRole}
                  customRole={customRole}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                />
                {activeTab === "deliverables" && (
                  <Deliverables />
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-6 shadow-sm min-h-[450px] flex flex-col justify-center items-center">
                <div className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="max-w-md space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-800">Ready for Assessment</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                    Upload a file or choose a template to view the evaluation cockpit
                  </p>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Once submitted, our AI parses structure and keywords, grades overall ATS compatibility, and compiles optimization fixes instantly.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 w-full max-w-sm space-y-2">
                  <button
                    onClick={handleLoadDemoResult}
                    className="w-full inline-flex items-center justify-center space-x-2 py-2 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors shadow-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>Load Sandbox Evaluation Preview</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
