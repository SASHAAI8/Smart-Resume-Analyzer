import React, { useState } from "react";
import { 
  FileText, 
  Presentation, 
  Copy, 
  Check, 
  Sparkles, 
  Award,
  BookOpen,
  ArrowRight
} from "lucide-react";
import { academicReportMarkdown, presentationSlides } from "../data/reportData";

export default function Deliverables() {
  const [activeSubTab, setActiveSubTab] = useState<"report" | "slides">("report");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSlideText = () => {
    return presentationSlides.map(slide => {
      return `SLIDE ${slide.slideNumber}: ${slide.title}\n` +
             slide.bullets.map(b => `  - ${b}`).join("\n") +
             (slide.notes ? `\nNotes: ${slide.notes}` : "") +
             `\n\n-------------------------------\n\n`;
    }).join("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
      {/* Visual Welcome Banner */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-5 text-white relative overflow-hidden shadow-sm">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-1 bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-indigo-400/20">
            <Award className="h-3.5 w-3.5" />
            <span>Project Deliverables Kit</span>
          </div>
          <h3 className="text-sm font-bold">Comprehensive Technical Portfolio</h3>
          <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
            Access the automatically compiled professional Technical Report and companion Presentation Slides outline. Use these resources to support academic validation and project showcases.
          </p>
        </div>
        <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10">
          <Sparkles className="h-40 w-40 text-indigo-400" />
        </div>
      </div>

      {/* Mini tabs */}
      <div className="flex space-x-2 border-b border-slate-100 pb-2">
        <button
          onClick={() => { setActiveSubTab("report"); setCopied(false); }}
          className={`flex items-center space-x-1.5 pb-2 text-xs font-bold border-b-2 transition-colors ${
            activeSubTab === "report" ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Technical Report (Markdown)</span>
        </button>
        <button
          onClick={() => { setActiveSubTab("slides"); setCopied(false); }}
          className={`flex items-center space-x-1.5 pb-2 text-xs font-bold border-b-2 transition-colors ${
            activeSubTab === "slides" ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Presentation className="h-3.5 w-3.5" />
          <span>Presentation Slides (9 Slots)</span>
        </button>
      </div>

      {/* Copy / Action panel */}
      <div className="flex justify-between items-center bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl">
        <span className="text-[11px] font-semibold text-slate-600">
          {activeSubTab === "report" ? "Structured Academic Markdown File" : "Curated Slide Titles, Bullets & Speaker Notes"}
        </span>
        <button
          onClick={() => handleCopy(activeSubTab === "report" ? academicReportMarkdown : getSlideText())}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-all shadow-sm"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-500" />
              <span className="text-emerald-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 text-slate-400" />
              <span>Copy Content</span>
            </>
          )}
        </button>
      </div>

      {/* Subtab Viewports */}
      <div className="border border-slate-200 rounded-xl max-h-96 overflow-y-auto bg-slate-50 p-4 font-mono text-[11px] text-slate-700 leading-relaxed shadow-inner">
        {activeSubTab === "report" ? (
          <pre className="whitespace-pre-wrap font-sans">{academicReportMarkdown}</pre>
        ) : (
          <div className="space-y-6 font-sans">
            {presentationSlides.map((slide, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5 shadow-sm">
                <div className="flex justify-between items-center border-b border-slate-100 pb-1.5">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">Slide {slide.slideNumber} of 9</span>
                  <span className="text-[10px] text-slate-400 font-semibold font-mono">Index Card</span>
                </div>
                <h4 className="font-bold text-slate-800 text-xs">{slide.title}</h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-600 text-[11px] font-medium">
                  {slide.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
                {slide.notes && (
                  <div className="mt-2 pt-2 border-t border-dashed border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Speaker Notes:</span>
                    <p className="text-[11px] text-slate-500 italic bg-slate-50/50 p-2 rounded border border-slate-100 font-medium">{slide.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Academic Advice section */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3">
        <BookOpen className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">Student Portfolio Guidance</span>
          <p className="text-xs text-amber-700 font-medium leading-relaxed">
            Copy this markdown and structure into your project documentation folder. For the PPT presentation, you can import this outline directly into slides software (such as PowerPoint or Google Slides) to complete your submission files.
          </p>
        </div>
      </div>
    </div>
  );
}
