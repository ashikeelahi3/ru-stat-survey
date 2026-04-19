"use client";

import { useState } from "react";

export default function ScaleRationale() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-base font-semibold text-slate-700">About this study</span>
        <svg
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 flex flex-col gap-4 border-t border-slate-50">
          {/* Hypothesis */}
          <div className="mt-4 bg-slate-50 rounded-xl px-4 py-3">
            <p className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-1">Study Hypothesis</p>
            <p className="text-base text-slate-700 leading-relaxed">
              Version B respondents (who completed the Financial Anxiety scale first) are expected to report
              higher PSS-10 scores than Version A respondents, due to <span className="font-semibold">financial priming</span>.
            </p>
          </div>

          {/* PSS-10 */}
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">PSS-10 — Perceived Stress Scale</p>
            <p className="text-base text-slate-600 leading-relaxed mb-2">
              A validated, widely used 10-item scale measuring general perceived stress over the past month.
              Because it measures general stress rather than a specific domain, it is susceptible to priming
              effects from preceding financially-themed questions.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress.{" "}
              <em>Journal of Health and Social Behavior, 24</em>(4), 385–396.
            </p>
          </div>

          {/* PFAS */}
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">PFAS — Personal Financial Anxiety Scale</p>
            <p className="text-base text-slate-600 leading-relaxed mb-2">
              A 7-item scale measuring anxiety specific to personal financial situations. Its conceptual
              adjacency to stress makes it a strong priming candidate — completing it first is hypothesised
              to activate financially-related stress cognitions.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Archuleta, K. L., Dale, A., & Spann, S. M. (2013). College students and financial distress:
              Exploring debt, financial satisfaction, and financial anxiety.{" "}
              <em>Journal of Financial Counseling and Planning, 24</em>(2), 50–62.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
