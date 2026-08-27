"use client";

import { useState } from "react";

export default function ScaleRationale() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-slate-700/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-base sm:text-lg font-bold text-slate-200">About this study</span>
        </div>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex flex-col gap-4 border-t border-slate-700">
          {/* PSS-10 */}
          <div className="mt-4 bg-slate-700/30 rounded-xl px-4 py-4">
            <p className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">PSS-10 — Perceived Stress Scale</p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-3">
              A validated, widely used 10-item scale measuring general perceived stress over the past month.
              Because it measures general stress rather than a specific domain, it is susceptible to priming
              effects from preceding financially-themed questions.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress.{" "}
              <em>Journal of Health and Social Behavior, 24</em>(4), 385–396.
            </p>
          </div>

          {/* Adapted FAS */}
          <div className="bg-slate-700/30 rounded-xl px-4 py-4">
            <p className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Adapted FAS — Financial Anxiety Scale (adapted)</p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-3">
              A 7-item scale measuring anxiety specific to financial situations, adapted from the published
              Financial Anxiety Scale (two original items retained, five substituted). Its conceptual
              adjacency to stress makes it a strong priming candidate — completing it first is hypothesised
              to activate financially-related stress cognitions.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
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
