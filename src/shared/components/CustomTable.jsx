"use client";

import React, { useState } from "react";

export default function CustomTable({
  columns = [],
  data = [],
  actions,
  itemsPerPage = 5,
  currentPage = 1,
  setCurrentPage,
  totalRecords = 0,
}) {
  // Calculate total pages based on total records from API
  const totalPages = Math.ceil(totalRecords / itemsPerPage);

  // For server-side pagination, use the data as-is (already paginated by API)
  const paginatedData = data;

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    if (setCurrentPage) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="w-full">
      <div className="overflow-x-auto border border-black rounded-xl">
        <table className="min-w-full bg-white text-black">
          {/* Header */}
          <thead className="border-b border-black bg-black text-white">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider"
                  style={col.width ? { width: `${col.width}%` } : {}}
                >
                  {col.header}
                </th>
              ))}

              {actions && (
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-black hover:bg-gray-200 hover:text-black hover:font-bold transition duration-200"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={colIndex}
                      className="px-6 py-4 text-sm"
                      style={col.width ? { width: `${col.width}%` } : {}}
                    >
                      {col.render
                        ? col.render(row[col.accessor], row)
                        : col.header.toLowerCase().includes("date")
                          ? new Date(row[col.accessor]).toLocaleDateString()
                          : row[col.accessor]}
                    </td>
                  ))}

                  {actions && <td className="px-6 py-4">{actions(row)}</td>}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="text-center py-8 text-sm"
                >
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-black text-sm disabled:opacity-30 hover:bg-black hover:text-white transition"
          >
            Previous
          </button>

          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index + 1)}
                className={`px-4 py-2 border border-black text-sm transition ${
                  currentPage === index + 1
                    ? "bg-black text-white"
                    : "bg-white hover:bg-black hover:text-white"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-black text-sm disabled:opacity-30 hover:bg-black hover:text-white transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
