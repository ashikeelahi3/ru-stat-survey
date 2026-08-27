"use client";

import React, { useMemo, useState } from 'react';
import type { DbResponse } from "@/lib/types/db";

interface AnalysisProps {
  responses: DbResponse[];
}

// ---------------------------------------------------------------------------
// P-value helpers — pure JS, no external library needed
// ---------------------------------------------------------------------------

/**
 * Regularised incomplete beta function I_x(a, b) via continued-fraction
 * (Lentz algorithm). Accurate enough for typical statistical use.
 */
function regularisedIncompleteBeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const lbeta = lgamma(a) + lgamma(b) - lgamma(a + b);
  const front = Math.exp(Math.log(x) * a + Math.log(1 - x) * b - lbeta) / a;

  // Use the symmetry relation when x > (a+1)/(a+b+2) for better convergence
  if (x > (a + 1) / (a + b + 2)) {
    return 1 - regularisedIncompleteBeta(1 - x, b, a);
  }

  // Lentz continued fraction
  const TINY = 1e-30;
  let f = TINY;
  let C = f;
  let D = 0;
  const maxIter = 200;

  for (let m = 0; m <= maxIter; m++) {
    for (let step = 0; step <= 1; step++) {
      let d: number;
      if (step === 0) {
        if (m === 0) {
          d = 1;
        } else {
          d = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
        }
      } else {
        d = -((a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
      }

      D = 1 + d * D;
      if (Math.abs(D) < TINY) D = TINY;
      C = 1 + d / C;
      if (Math.abs(C) < TINY) C = TINY;
      D = 1 / D;
      const delta = C * D;
      f *= delta;
      if (Math.abs(delta - 1) < 1e-10) break;
    }
  }

  return front * f;
}

/** Lanczos approximation for log-gamma */
function lgamma(x: number): number {
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
  x -= 1;
  let a = c[0];
  const t = x + g + 0.5;
  for (let i = 1; i < g + 2; i++) a += c[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

/**
 * Two-tailed p-value for a t-statistic with `df` degrees of freedom.
 */
function twoTailedPValue(t: number, df: number): number {
  const x = df / (df + t * t);
  const ib = regularisedIncompleteBeta(x, df / 2, 0.5);
  return Math.min(1, ib); // ib already equals the two-tailed p
}

function significanceLabel(p: number): { label: string; color: string } {
  if (p < 0.001) return { label: "p < 0.001 (***)", color: "text-green-300" };
  if (p < 0.01)  return { label: "p < 0.01  (**)",  color: "text-green-400" };
  if (p < 0.05)  return { label: "p < 0.05  (*)",   color: "text-yellow-300" };
  return { label: "p ≥ 0.05 (ns)",  color: "text-red-400" };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

type AttentionFilter = "all" | "passed" | "failed";

export function Analysis({ responses }: AnalysisProps) {
  const [attentionFilter, setAttentionFilter] = useState<AttentionFilter>("all");

  const filteredResponses = useMemo(() => {
    if (attentionFilter === "passed")  return responses.filter(r => r.attention_check_passed === true);
    if (attentionFilter === "failed")  return responses.filter(r => r.attention_check_passed === false);
    return responses;
  }, [responses, attentionFilter]);

  const stats = useMemo(() => {
    const groupA = filteredResponses.filter(r => r.version === "A");
    const groupB = filteredResponses.filter(r => r.version === "B");

    function calcStats(data: number[]) {
      if (data.length === 0) return { n: 0, mean: 0, var: 0 };
      const mean = data.reduce((a, b) => a + b, 0) / data.length;
      const variance =
        data.length > 1
          ? data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (data.length - 1)
          : 0;
      return { n: data.length, mean, var: variance };
    }

    function welchTTest(
      sA: { n: number; mean: number; var: number },
      sB: { n: number; mean: number; var: number }
    ) {
      if (sA.n < 2 || sB.n < 2) return null;
      if (sA.var === 0 && sB.var === 0) return null;

      const vA = sA.var / sA.n;
      const vB = sB.var / sB.n;
      const t = (sA.mean - sB.mean) / Math.sqrt(vA + vB);
      const df =
        Math.pow(vA + vB, 2) /
        (Math.pow(vA, 2) / (sA.n - 1) + Math.pow(vB, 2) / (sB.n - 1));
      const p = twoTailedPValue(t, df);
      return { t, df, p };
    }

    const pfasA = groupA.map(r => r.pfas_total_score).filter((s): s is number => s !== null);
    const pfasB = groupB.map(r => r.pfas_total_score).filter((s): s is number => s !== null);
    const pssA  = groupA.map(r => r.pss_total_score).filter((s): s is number => s !== null);
    const pssB  = groupB.map(r => r.pss_total_score).filter((s): s is number => s !== null);

    const sPfasA = calcStats(pfasA);
    const sPfasB = calcStats(pfasB);
    const sPssA  = calcStats(pssA);
    const sPssB  = calcStats(pssB);

    return {
      pfas: { statsA: sPfasA, statsB: sPfasB, ttest: welchTTest(sPfasA, sPfasB) },
      pss:  { statsA: sPssA,  statsB: sPssB,  ttest: welchTTest(sPssA,  sPssB)  },
    };
  }, [filteredResponses]);

  function ResultBox({ ttest }: { ttest: { t: number; df: number; p: number } | null }) {
    if (!ttest) return <div className="text-gray-500">Not enough data for t-test</div>;
    const sig = significanceLabel(ttest.p);
    const significant = ttest.p < 0.05;
    return (
      <div className={`p-4 rounded border font-mono text-sm sm:text-base space-y-1 ${
        significant ? "bg-blue-900/50 border-blue-800" : "bg-gray-900/70 border-gray-600"
      }`}>
        <div className="text-blue-200">t = {ttest.t.toFixed(4)}</div>
        <div className="text-blue-200">df = {ttest.df.toFixed(4)}</div>
        <div className="text-blue-200">p = {ttest.p < 0.0001 ? ttest.p.toExponential(4) : ttest.p.toFixed(4)}</div>
        <div className={`font-semibold ${sig.color}`}>{sig.label}</div>
      </div>
    );
  }

  function GroupBox({ label, s }: { label: string; s: { n: number; mean: number; var: number } }) {
    return (
      <div className="bg-gray-900 p-4 rounded border border-gray-700 space-y-1">
        <div className="text-sm font-medium text-gray-400 mb-2">{label}</div>
        <div className="text-white text-sm">n = {s.n}</div>
        <div className="text-white text-sm">Mean = {s.mean.toFixed(4)}</div>
        <div className="text-white text-sm">Var = {s.var.toFixed(4)}</div>
        <div className="text-white text-sm">SD = {Math.sqrt(s.var).toFixed(4)}</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700">
      <h2 className="text-xl font-bold text-white mb-1">Statistical Analysis (Welch's T-Test)</h2>
      <p className="text-gray-400 mb-4 text-sm">
        Two-tailed Welch's t-test comparing Version A vs Version B (α = 0.05)
      </p>

      {/* Attention Check Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="text-sm text-gray-400 font-medium">Attention Check:</span>
        {(["all", "passed", "failed"] as AttentionFilter[]).map((opt) => {
          const count =
            opt === "all"    ? responses.length
            : opt === "passed" ? responses.filter(r => r.attention_check_passed === true).length
            :                    responses.filter(r => r.attention_check_passed === false).length;
          const active = attentionFilter === opt;
          const colors =
            opt === "passed" ? active ? "bg-green-600 text-white border-green-500" : "bg-gray-800 text-green-400 border-green-700 hover:bg-green-900/40"
            : opt === "failed" ? active ? "bg-red-700 text-white border-red-600" : "bg-gray-800 text-red-400 border-red-700 hover:bg-red-900/40"
            : active ? "bg-blue-600 text-white border-blue-500" : "bg-gray-800 text-gray-300 border-gray-600 hover:bg-gray-700";
          return (
            <button
              key={opt}
              onClick={() => setAttentionFilter(opt)}
              className={`px-3 py-1.5 rounded-md border text-sm font-medium transition-colors ${colors}`}
            >
              {opt === "all" ? "All" : opt === "passed" ? "✓ Passed" : "✗ Failed"}
              <span className="ml-2 text-xs opacity-75">({count})</span>
            </button>
          );
        })}
        <span className="text-xs text-gray-500 ml-auto">
          Showing {filteredResponses.length} of {responses.length} responses
        </span>
      </div>

      <div className="space-y-8">
        {/* PFAS */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-3">Financial Anxiety (Adapted FAS Total Score)</h3>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <GroupBox label="Version A" s={stats.pfas.statsA} />
            <GroupBox label="Version B" s={stats.pfas.statsB} />
            <ResultBox ttest={stats.pfas.ttest} />
          </div>
        </div>

        {/* PSS */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-3">Perceived Stress (PSS Total Score)</h3>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <GroupBox label="Version A" s={stats.pss.statsA} />
            <GroupBox label="Version B" s={stats.pss.statsB} />
          <ResultBox ttest={stats.pss.ttest} />
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-6">
        * ns = not significant · * p&lt;0.05 · ** p&lt;0.01 · *** p&lt;0.001
      </p>
    </div>
  );
}
