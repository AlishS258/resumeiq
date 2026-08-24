"use client";

import { useState } from "react";

interface Analysis {
  atsScore: number;
  matchScore: number;
  summary: string;
  strengths: string[];
  missingSkills: string[];
  keywords: string[];
  improvements: string[];
}

export default function Home() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadResumeExample = () => {
    setResume(
      `Alishba Azhar

AI Developer

Skills:
Next.js, TypeScript, React, Tailwind CSS, Python, AI APIs

Experience:
Built AI-powered web applications using Next.js and TypeScript.
Created chatbot applications and AI automation projects.
Worked with REST APIs and modern frontend technologies.

Education:
Bachelor's in Artificial Intelligence`
    );
  };

  const loadJobExample = () => {
    setJobDescription(
      `AI Frontend Developer

We are looking for an AI-focused frontend developer.

Requirements:
- Strong knowledge of React and Next.js
- TypeScript experience
- Experience integrating AI APIs
- Tailwind CSS
- REST APIs
- Strong problem-solving skills

Nice to have:
- Python
- Generative AI
- RAG
- AI automation`
    );
  };

  const clearAll = () => {
    setResume("");
    setJobDescription("");
    setAnalysis(null);
    setError("");
  };

  const analyzeResume = async () => {
    if (!resume.trim() || !jobDescription.trim()) return;

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resume,
          jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setAnalysis(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to analyze your resume."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-200px] right-[-100px] h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/[0.06] bg-[#070b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 font-black text-slate-950">
              R
            </div>

            <div>
              <h1 className="text-lg font-bold">
                Resume<span className="text-cyan-400">IQ</span>
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
                AI Career Intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-400 sm:block">
              ● AI Ready
            </span>

            <button
              onClick={clearAll}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5"
            >
              Clear
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-16 text-center">
        <div className="mx-auto mb-5 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs text-cyan-300">
          ✦ AI-powered resume intelligence
        </div>

        <h2 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Turn your resume into a{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
            stronger application.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Compare your resume with a job description and discover exactly how
          to improve your chances of getting shortlisted.
        </p>
      </section>

      {/* Input Cards */}
      <section className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Resume */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10">
                  📄
                </div>

                <div>
                  <h3 className="font-semibold">Your Resume</h3>
                  <p className="text-xs text-slate-500">
                    Your current resume
                  </p>
                </div>
              </div>

              <button
                onClick={loadResumeExample}
                className="rounded-lg border border-cyan-400/10 px-3 py-2 text-xs text-cyan-300 transition hover:bg-cyan-400/5"
              >
                Use Example
              </button>
            </div>

            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your resume here..."
              className="h-80 w-full resize-none rounded-xl border border-white/[0.08] bg-[#050912] p-4 text-sm leading-6 text-slate-200 outline-none transition focus:border-cyan-400/50"
            />

            <div className="mt-3 text-xs text-slate-600">
              {resume.length} characters
            </div>
          </div>

          {/* Job */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/10">
                  💼
                </div>

                <div>
                  <h3 className="font-semibold">Job Description</h3>
                  <p className="text-xs text-slate-500">
                    Target position
                  </p>
                </div>
              </div>

              <button
                onClick={loadJobExample}
                className="rounded-lg border border-blue-400/10 px-3 py-2 text-xs text-blue-300 transition hover:bg-blue-400/5"
              >
                Use Example
              </button>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="h-80 w-full resize-none rounded-xl border border-white/[0.08] bg-[#050912] p-4 text-sm leading-6 text-slate-200 outline-none transition focus:border-blue-400/50"
            />

            <div className="mt-3 text-xs text-slate-600">
              {jobDescription.length} characters
            </div>
          </div>
        </div>

        {/* Analyze */}
        <div className="flex flex-col items-center py-10">
          <button
            onClick={analyzeResume}
            disabled={loading || !resume.trim() || !jobDescription.trim()}
            className="rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <span className="flex items-center gap-3">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                Analyzing...
              </span>
            ) : (
              "✨ Analyze My Resume →"
            )}
          </button>

          {error && (
            <div className="mt-5 max-w-xl rounded-xl border border-red-400/20 bg-red-400/5 px-5 py-4 text-sm text-red-300">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Results */}
        {analysis && (
          <section className="mb-20 animate-[fadeIn_0.5s_ease-out]">
            <div className="mb-8">
              <p className="text-sm font-medium text-cyan-400">
                ANALYSIS COMPLETE
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                Your Resume Report
              </h3>

              <p className="mt-2 max-w-2xl text-slate-400">
                {analysis.summary}
              </p>
            </div>

            {/* Scores */}
            <div className="grid gap-5 md:grid-cols-2">
              <ScoreCard
                title="ATS Score"
                score={analysis.atsScore}
                description="How well your resume is optimized for applicant tracking systems."
              />

              <ScoreCard
                title="Job Match"
                score={analysis.matchScore}
                description="How closely your experience matches this specific role."
              />
            </div>

            {/* Details */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <ResultCard
                title="💪 Strengths"
                items={analysis.strengths}
              />

              <ResultCard
                title="⚠️ Missing Skills"
                items={analysis.missingSkills}
              />

              <ResultCard
                title="🔑 Recommended Keywords"
                items={analysis.keywords}
              />

              <ResultCard
                title="🚀 Improvements"
                items={analysis.improvements}
              />
            </div>
          </section>
        )}
      </section>

      <footer className="border-t border-white/[0.06] py-8 text-center">
        <p className="text-xs text-slate-600">
          ResumeIQ · AI-powered career intelligence
        </p>
      </footer>
    </main>
  );
}

function ScoreCard({
  title,
  score,
  description,
}: {
  title: string;
  score: number;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            {description}
          </p>
        </div>

        <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-cyan-400/30">
          <span className="text-2xl font-bold text-cyan-300">
            {score}
          </span>
        </div>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-cyan-400 transition-all duration-1000"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function ResultCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
      <h4 className="text-lg font-semibold">{title}</h4>

      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-white/[0.06] bg-black/20 p-3 text-sm leading-6 text-slate-300"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}