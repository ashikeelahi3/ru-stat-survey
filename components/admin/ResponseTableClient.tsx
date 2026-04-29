"use client";

import { useState, useMemo } from "react";
import type { DbResponse } from "@/lib/types/db";

interface ResponseTableClientProps {
  responses: DbResponse[];
}

export function ResponseTableClient({ responses }: ResponseTableClientProps) {
  const [versionFilter, setVersionFilter] = useState<"all" | "A" | "B">("all");
  const [attentionCheckFilter, setAttentionCheckFilter] = useState<"all" | "passed" | "failed">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 10;

  const filteredResponses = useMemo(() => {
    return responses.filter((r) => {
      const matchesVersion = versionFilter === "all" || r.version === versionFilter;
      const matchesAttention = attentionCheckFilter === "all" || 
        (attentionCheckFilter === "passed" && r.attention_check_value === 4) ||
        (attentionCheckFilter === "failed" && r.attention_check_value !== 4);
      const matchesSearch = searchTerm === "" || 
        r.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.student_department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesVersion && matchesAttention && matchesSearch;
    });
  }, [responses, versionFilter, attentionCheckFilter, searchTerm]);

  // Calculate version-wise statistics (independent of version filter, only affected by attention check)
  const versionStats = useMemo(() => {
    const versionA = responses.filter(r => 
      r.version === "A" && (
        attentionCheckFilter === "all" || 
        (attentionCheckFilter === "passed" && r.attention_check_value === 4) || 
        (attentionCheckFilter === "failed" && r.attention_check_value !== 4)
      )
    );
    const versionB = responses.filter(r => 
      r.version === "B" && (
        attentionCheckFilter === "all" || 
        (attentionCheckFilter === "passed" && r.attention_check_value === 4) || 
        (attentionCheckFilter === "failed" && r.attention_check_value !== 4)
      )
    );
    
    const calcStats = (responseList: DbResponse[]) => {
      if (responseList.length === 0) return { count: 0, avgPFAS: "0.00", avgPSS: "0.00" };
      const pfasSum = responseList.reduce((sum, r) => sum + (r.pfas_total_score || 0), 0);
      const pssSum = responseList.reduce((sum, r) => sum + (r.pss_total_score || 0), 0);
      return {
        count: responseList.length,
        avgPFAS: (pfasSum / responseList.length).toFixed(2),
        avgPSS: (pssSum / responseList.length).toFixed(2),
      };
    };

    return [
      { version: "A", ...calcStats(versionA) },
      { version: "B", ...calcStats(versionB) },
    ];
  }, [responses, attentionCheckFilter]);

  const totalPages = Math.ceil(filteredResponses.length / itemsPerPage);
  const paginatedResponses = filteredResponses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="flex flex-col gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by name, department, or ID..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex gap-2">
              <span className="text-sm text-gray-400 py-2">Version:</span>
              <button
                onClick={() => {
                  setVersionFilter("all");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  versionFilter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                All
              </button>
              <button
                onClick={() => {
                  setVersionFilter("A");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  versionFilter === "A"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Version A
              </button>
              <button
                onClick={() => {
                  setVersionFilter("B");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  versionFilter === "B"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Version B
              </button>
            </div>
            <div className="flex gap-2">
              <span className="text-sm text-gray-400 py-2">Attention Check:</span>
              <button
                onClick={() => {
                  setAttentionCheckFilter("all");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  attentionCheckFilter === "all"
                    ? "bg-green-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                All
              </button>
              <button
                onClick={() => {
                  setAttentionCheckFilter("passed");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  attentionCheckFilter === "passed"
                    ? "bg-green-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Passed
              </button>
              <button
                onClick={() => {
                  setAttentionCheckFilter("failed");
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  attentionCheckFilter === "failed"
                    ? "bg-red-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Failed
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Version-wise Statistics */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="px-4 py-3 bg-gray-900 border-b border-gray-700">
          <h3 className="text-sm font-semibold text-white">Version-wise Statistics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Version
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Count
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Avg PFAS
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Avg PSS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {versionStats.map((stat) => (
                <tr key={stat.version} className="hover:bg-gray-750 transition-colors">
                  <td className="px-4 py-3 text-sm">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      stat.version === "A"
                        ? "bg-blue-900 text-blue-200 border border-blue-700"
                        : "bg-purple-900 text-purple-200 border border-purple-700"
                    }`}>
                      Version {stat.version}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-300">{stat.count}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="text-green-400 font-semibold">{stat.avgPFAS}</span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <span className="text-yellow-400 font-semibold">{stat.avgPSS}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Version
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Age
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  PFAS
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  PSS
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Attention Check
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Submitted
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {paginatedResponses.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-400">
                    No responses found
                  </td>
                </tr>
              ) : (
                paginatedResponses.map((response) => (
                  <tr key={response.id} className="hover:bg-gray-750 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-300 font-mono">
                      {response.id.slice(0, 8)}...
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          response.version === "A"
                            ? "bg-blue-900 text-blue-200 border border-blue-700"
                            : "bg-purple-900 text-purple-200 border border-purple-700"
                        }`}
                      >
                        {response.version}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-white">{response.student_name}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{response.student_department}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{response.student_age}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className="text-green-400 font-semibold">
                        {response.pfas_total_score || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className="text-yellow-400 font-semibold">
                        {response.pss_total_score || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        response.attention_check_value === 4
                          ? "bg-green-900 text-green-200 border border-green-700"
                          : "bg-red-900 text-red-200 border border-red-700"
                      }`}>
                        {response.attention_check_value === 4 ? "✓ Passed" : "✗ Failed"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-400">
                      {new Date(response.submitted_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-gray-900 px-4 py-3 border-t border-gray-700 flex items-center justify-between">
            <div className="text-sm text-gray-400">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredResponses.length)} of{" "}
              {filteredResponses.length} results
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
