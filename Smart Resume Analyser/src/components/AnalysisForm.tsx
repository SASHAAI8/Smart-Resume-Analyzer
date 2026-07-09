import React, { useRef } from "react";
import { 
  Briefcase, 
  Sliders, 
  Upload, 
  CheckCircle2, 
  RefreshCw, 
  Search, 
  FileCheck,
  Award,
  Terminal
} from "lucide-react";
import { JobRole } from "../types";

interface AnalysisFormProps {
  jobRole: JobRole;
  setJobRole: (role: JobRole) => void;
  customRole: string;
  setCustomRole: (val: string) => void;
  resumeText: string;
  setResumeText: (val: string) => void;
  file: File | null;
  setFile: (file: File | null) => void;
  isDragging: boolean;
  setIsDragging: (val: boolean) => void;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onPreSeed: (role: JobRole) => void;
}

export default function AnalysisForm({
  jobRole,
  setJobRole,
  customRole,
  setCustomRole,
  resumeText,
  setResumeText,
  file,
  setFile,
  isDragging,
  setIsDragging,
  loading,
  onSubmit,
  onPreSeed,
}: AnalysisFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      const ext = selectedFile.name.toLowerCase().split('.').pop();
      if (selectedFile.type === "application/pdf" || ext === "pdf" || selectedFile.type === "text/plain" || ext === "txt") {
        setFile(selectedFile);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFile(files[0]);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div className="flex items-center space-x-2 pb-4 border-b border-slate-100">
        <FileCheck className="h-5 w-5 text-indigo-600" />
        <h2 className="text-sm font-bold text-slate-800">1. Setup Analysis Target</h2>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Industry / Role Selector */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Target Job Role
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(["Web Developer", "Data Analyst", "AI Engineer", "Cloud Engineer"] as JobRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setJobRole(role)}
                className={`px-3 py-2.5 text-xs font-semibold rounded-xl text-left transition-all border ${
                  jobRole === role
                    ? "bg-indigo-50 border-indigo-400 text-indigo-800 shadow-sm"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Briefcase className="h-3.5 w-3.5 opacity-70" />
                  <span>{role}</span>
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setJobRole("Custom")}
              className={`col-span-2 px-3 py-2.5 text-xs font-semibold rounded-xl text-left transition-all border ${
                jobRole === "Custom"
                  ? "bg-indigo-50 border-indigo-400 text-indigo-800 shadow-sm"
                  : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Sliders className="h-3.5 w-3.5 opacity-70" />
                <span>Custom Industry Profile</span>
              </div>
            </button>
          </div>

          {jobRole === "Custom" && (
            <input
              type="text"
              placeholder="e.g. Cybersecurity Associate, Product Manager, DevOps Engineer"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              className="mt-3 w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 font-medium"
              required
            />
          )}
        </div>

        {/* File Ingest */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Resume File (PDF or TXT)
          </label>
          
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-indigo-500 bg-indigo-50/50"
                : file
                ? "border-emerald-400 bg-emerald-50/5"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.txt"
              className="hidden"
            />

            {file ? (
              <div className="space-y-2">
                <div className="mx-auto h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 truncate max-w-xs mx-auto">
                    {file.name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {(file.size / 1024).toFixed(1)} KB • Click or drop to replace
                  </p>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="px-2 py-1 text-[10px] font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded"
                >
                  Remove File
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="mx-auto h-9 w-9 rounded-full bg-slate-50 border border-slate-250 flex items-center justify-center text-slate-500">
                  <Upload className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Upload your resume document
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                    Supports raw PDF and standard .txt text files
                  </p>
                </div>
                <span className="inline-block px-3 py-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 rounded-lg">
                  Browse File
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Or Copy & Paste Resume Text
            </label>
            <span className="text-[10px] text-slate-400 font-medium">
              Optional fallback
            </span>
          </div>
          <textarea
            rows={5}
            placeholder="Paste your plain-text resume here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-slate-700 bg-slate-50/50 placeholder:text-slate-400"
          />
        </div>

        {/* Helper seeds */}
        <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 space-y-2">
          <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
            Quick Sandbox Templates
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {(["Web Developer", "Data Analyst", "AI Engineer", "Cloud Engineer"] as JobRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => onPreSeed(role)}
                className="px-2 py-1.5 text-[10px] font-medium bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-left transition-colors truncate"
              >
                📝 Sample {role}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-100"
        >
          {loading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Analyzing Document Content...</span>
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              <span>Evaluate and Generate Feedback</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
