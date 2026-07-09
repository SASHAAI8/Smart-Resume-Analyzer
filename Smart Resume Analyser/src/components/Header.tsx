import React from "react";
import { Sparkles, FileText, Download } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-150">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 tracking-tight text-lg">Smart Resume Analyzer</span>
                <span className="text-[10px] px-2 py-0.5 font-bold text-indigo-700 bg-indigo-50 rounded-full border border-indigo-100 uppercase tracking-wider">
                  AI-Based Feedback Engine
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Evaluate and optimize resumes against Applicant Tracking System (ATS) hiring standards
              </p>
            </div>
          </div>

          {/* Subtitle / Status */}
          <div className="flex items-center space-x-4">
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full flex items-center space-x-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>System Ready</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
