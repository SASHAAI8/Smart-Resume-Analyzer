import React from "react";
import { 
  CheckCircle, 
  AlertTriangle, 
  Terminal, 
  User, 
  Mail, 
  Phone, 
  Link as LinkIcon, 
  GraduationCap, 
  Layers,
  Sparkles,
  ArrowRight,
  ClipboardList
} from "lucide-react";
import { AnalysisResponse, JobRole } from "../types";

interface DashboardProps {
  result: AnalysisResponse;
  jobRole: JobRole;
  customRole: string;
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

export default function Dashboard({
  result,
  jobRole,
  customRole,
  activeTab,
  setActiveTab,
}: DashboardProps) {
  const finalRoleName = jobRole === "Custom" ? customRole : jobRole;

  // Render a visual progress circle
  const renderCircleProgress = (score: number, colorClass: string) => {
    const radius = 28;
    const strokeWidth = 5;
    const circum = 2 * Math.PI * radius;
    const offset = circum * (1 - score / 100);

    return (
      <div className="relative inline-flex items-center justify-center">
        <svg className="w-16 h-16 transform -rotate-90">
          <circle cx="32" cy="32" r={radius} stroke="#f1f5f9" strokeWidth={strokeWidth} fill="transparent" />
          <circle 
            cx="32" cy="32" r={radius} 
            stroke={colorClass} 
            strokeWidth={strokeWidth} 
            fill="transparent" 
            strokeDasharray={circum}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <span className="absolute text-sm font-bold text-slate-800 font-mono">
          {score}
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Visual Header / Summary Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 mb-6 border-b border-slate-100 gap-3">
          <div>
            <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Analysis Overview</span>
            <h2 className="text-base font-bold text-slate-800">
              Evaluated Profile: <span className="text-indigo-600 font-semibold">{finalRoleName}</span>
            </h2>
          </div>
          <span className="text-xs px-2.5 py-1 font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg">
            ATS Heuristics Model v3.2
          </span>
        </div>

        {/* Triple gauges */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-50/50 rounded-xl p-4 text-center border border-slate-150 flex flex-col justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ATS Match Score</span>
            <div className="my-3">
              {renderCircleProgress(result.atsScore, "#6366f1")}
            </div>
            <span className="text-[10px] font-bold uppercase text-slate-500">Ontology alignment</span>
          </div>

          <div className="bg-slate-50/50 rounded-xl p-4 text-center border border-slate-150 flex flex-col justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Overall Grade</span>
            <div className="my-3">
              {renderCircleProgress(result.score, result.score >= 80 ? "#10b981" : result.score >= 60 ? "#f59e0b" : "#ef4444")}
            </div>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full inline-block ${
              result.score >= 80 ? "bg-emerald-50 text-emerald-700" : result.score >= 60 ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
            }`}>
              {result.score >= 80 ? "Excellent" : result.score >= 60 ? "Needs Polish" : "Weak Match"}
            </span>
          </div>

          <div className="bg-slate-50/50 rounded-xl p-4 text-center border border-slate-150 flex flex-col justify-between items-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Structural Score</span>
            <div className="my-3">
              {renderCircleProgress(result.structureScore, "#3b82f6")}
            </div>
            <span className="text-[10px] font-bold uppercase text-slate-500">Completeness check</span>
          </div>
        </div>
      </div>

      {/* Tabs Menu inside Cockpit */}
      <div className="flex border-b border-slate-200 bg-white rounded-xl p-1 shadow-sm">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
            activeTab === "overview" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Structure
        </button>
        <button
          onClick={() => setActiveTab("keywords")}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
            activeTab === "keywords" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          ATS Keywords
        </button>
        <button
          onClick={() => setActiveTab("suggestions")}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
            activeTab === "suggestions" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Suggestions
        </button>
        <button
          onClick={() => setActiveTab("parsed")}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${
            activeTab === "parsed" ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          Extracted Info
        </button>
        <button
          onClick={() => setActiveTab("deliverables")}
          className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all text-emerald-700 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 ${
            activeTab === "deliverables" ? "bg-emerald-600 text-white border-transparent" : ""
          }`}
        >
          Report & PPT Guide
        </button>
      </div>

      {/* Overview content */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          {result.sections.map((sec, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-800 text-sm">{sec.name}</span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    sec.status === "Excellent" 
                      ? "bg-emerald-50 text-emerald-700" 
                      : sec.status === "Good"
                      ? "bg-blue-50 text-blue-700"
                      : sec.status === "Needs Improvement"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-rose-50 text-rose-700"
                  }`}>
                    {sec.status}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  {sec.score}/100
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {sec.feedback}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Keywords Tab */}
      {activeTab === "keywords" && (
        <div className="space-y-5">
          {/* Detailed contextual parsing summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center space-x-1.5">
              <Terminal className="h-4 w-4" />
              <span>ATS Semantic Integration</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {result.atsAnalysis.atsCompatibilityFeedback}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Matched list */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center space-x-1.5">
                <CheckCircle className="h-4 w-4" />
                <span>Found Keywords ({result.atsAnalysis.matchedKeywords.length})</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {result.atsAnalysis.matchedKeywords.map((kw, i) => (
                  <span key={i} className="px-2 py-1 bg-emerald-50 border border-emerald-150 text-emerald-800 text-[10px] font-bold rounded-md">
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing list */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 flex items-center space-x-1.5">
                <AlertTriangle className="h-4 w-4" />
                <span>Critical Missing Keywords ({result.atsAnalysis.missingKeywords.length})</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {result.atsAnalysis.missingKeywords.map((kw, i) => (
                  <span key={i} className="px-2 py-1 bg-rose-50 border border-rose-150 text-rose-800 text-[10px] font-bold rounded-md">
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Skill Analysis list */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Technical & Professional Skill Grid
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="pb-2">Skill / Tag</th>
                    <th className="pb-2">Type</th>
                    <th className="pb-2">Status</th>
                    <th className="pb-2">Importance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs font-medium">
                  {result.skillsAnalysis.map((sk, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-2.5 font-bold text-slate-800">{sk.skill}</td>
                      <td className="py-2.5 text-slate-500 capitalize">{sk.type}</td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          sk.status === "matched" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                        }`}>
                          {sk.status}
                        </span>
                      </td>
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          sk.importance === "high" ? "bg-red-50 text-red-700" : "bg-slate-100 text-slate-600"
                        }`}>
                          {sk.importance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions tab */}
      {activeTab === "suggestions" && (
        <div className="space-y-4">
          {result.suggestions.map((sug, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-lg text-[10px] uppercase">
                  {sug.category}
                </span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                  sug.priority === "High" ? "bg-rose-50 text-rose-700" : sug.priority === "Medium" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"
                }`}>
                  Priority: {sug.priority}
                </span>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-800 flex items-start space-x-1.5">
                  <span className="text-rose-500 shrink-0">Issue:</span>
                  <span>{sug.issue}</span>
                </p>
                <p className="text-xs font-medium text-emerald-800 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100 flex items-start space-x-1.5">
                  <span className="font-bold shrink-0 text-emerald-700">Recommended Fix:</span>
                  <span>{sug.fix}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Parsed Extracted metadata */}
      {activeTab === "parsed" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800">Extracted ATS Profile Overview</h3>
            <p className="text-xs text-slate-400 mt-1">This represents the exact data structures extracted from your resume content by the parser.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-150 space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Personal & Contacts</span>
              <div className="space-y-1.5 text-xs font-semibold text-slate-700">
                <p className="flex items-center space-x-2">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span>Name: {result.parsedInfo.name || "Not found"}</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span>Email: {result.parsedInfo.email || "Not found"}</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>Phone: {result.parsedInfo.phone || "Not found"}</span>
                </p>
              </div>
            </div>

            <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-150 space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Links & Profiles</span>
              <div className="space-y-1.5 text-xs font-semibold text-slate-600">
                {result.parsedInfo.links && result.parsedInfo.links.length > 0 ? (
                  result.parsedInfo.links.map((link, i) => (
                    <p key={i} className="flex items-center space-x-2">
                      <LinkIcon className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                      <span className="truncate">{link}</span>
                    </p>
                  ))
                ) : (
                  <p className="text-slate-400 italic">No links extracted</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
              <GraduationCap className="h-4 w-4" />
              <span>Extracted Education Timeline</span>
            </h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-600 leading-relaxed font-semibold">
              {result.parsedInfo.education && result.parsedInfo.education.length > 0 ? (
                <ul className="list-disc pl-4 space-y-1">
                  {result.parsedInfo.education.map((edu, i) => (
                    <li key={i}>{edu}</li>
                  ))}
                </ul>
              ) : (
                <p className="italic">No education details parsed</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
              <Layers className="h-4 w-4" />
              <span>Experience & Accomplishment Highlights</span>
            </h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-600 leading-relaxed font-semibold">
              {result.parsedInfo.experienceHighlights && result.parsedInfo.experienceHighlights.length > 0 ? (
                <ul className="list-disc pl-4 space-y-1">
                  {result.parsedInfo.experienceHighlights.map((exp, i) => (
                    <li key={i}>{exp}</li>
                  ))}
                </ul>
              ) : (
                <p className="italic">No experience highlights parsed</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
