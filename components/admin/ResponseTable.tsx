import type { DbResponse } from "@/lib/types/db";
import { ResponseTableClient } from "./ResponseTableClient";

interface ResponseTableProps {
  responses: DbResponse[];
}

export function ResponseTable({ responses }: ResponseTableProps) {
  // Calculate statistics on the server
  const stats = (() => {
    if (responses.length === 0) {
      return {
        total: 0,
        versionA: 0,
        versionB: 0,
        avgPFAS: "0.00",
        avgPSS: "0.00",
      };
    }
    
    const versionA = responses.filter(r => r.version === "A");
    const versionB = responses.filter(r => r.version === "B");
    const avgPFAS = responses.reduce((sum, r) => sum + (r.pfas_total_score || 0), 0) / responses.length;
    const avgPSS = responses.reduce((sum, r) => sum + (r.pss_total_score || 0), 0) / responses.length;
    
    return {
      total: responses.length,
      versionA: versionA.length,
      versionB: versionB.length,
      avgPFAS: isNaN(avgPFAS) ? "0.00" : avgPFAS.toFixed(2),
      avgPSS: isNaN(avgPSS) ? "0.00" : avgPSS.toFixed(2),
    };
  })();

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Total Responses</p>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Version A</p>
          <p className="text-2xl font-bold text-blue-400">{stats.versionA}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Version B</p>
          <p className="text-2xl font-bold text-purple-400">{stats.versionB}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Avg Financial Anxiety (FAS)</p>
          <p className="text-2xl font-bold text-green-400">{stats.avgPFAS}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Avg PSS</p>
          <p className="text-2xl font-bold text-yellow-400">{stats.avgPSS}</p>
        </div>
      </div>

      {/* Client-side interactive table */}
      <ResponseTableClient responses={responses} />
    </div>
  );
}
