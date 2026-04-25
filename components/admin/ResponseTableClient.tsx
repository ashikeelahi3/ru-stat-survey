"use client";

import { useState, useMemo } from "react";
import type { DbResponse } from "@/lib/types/db";

interface ResponseTableClientProps {
  responses: DbResponse[];
}

export function ResponseTableClient({ responses }: ResponseTableClientProps) {
  const [versionFilter, setVersionFilter] = useState<"all" | "A" | "B">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 10;

  const filteredResponses = useMemo(() => {
    return responses.filter((r) => {
      const matchesVersion = versionFilter === "all" || r.version === versionFilter;
      const matchesSearch = searchTerm === "" || 
        r.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.student_department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesVersion && matchesSearch;
    });
  }, [responses, versionFilter, searchTerm]);

  const totalPages = Math.ceil(filteredResponses.length / itemsPerPage);
  const paginatedResponses = filteredResponses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="flex flex-col md:flex-row gap-4">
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
          <div className="flex gap-2">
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
                  Submitted
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {paginatedResponses.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-gray-400">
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
