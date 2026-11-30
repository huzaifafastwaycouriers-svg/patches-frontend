"use client";

import React from "react";

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  showPages = 5,
  className = "",
  size = "md",
}) => {
  // Generate page numbers to display
  const generatePageNumbers = () => {
    const pages = [];
    const halfShow = Math.floor(showPages / 2);

    let startPage = Math.max(1, currentPage - halfShow);
    let endPage = Math.min(totalPages, currentPage + halfShow);

    // Adjust if we're near the beginning
    if (currentPage <= halfShow) {
      endPage = Math.min(totalPages, showPages);
    }

    // Adjust if we're near the end
    if (currentPage + halfShow >= totalPages) {
      startPage = Math.max(1, totalPages - showPages + 1);
    }

    // Add first page and ellipsis if needed
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push("...");
      }
    }

    // Add visible pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Add last page and ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push("...");
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const handlePageClick = (page) => {
    if (page !== "..." && page !== currentPage && onPageChange) {
      onPageChange(page);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  // Size variants
  const sizeClasses = {
    sm: {
      button: "px-2 py-1 text-sm",
      container: "gap-1",
    },
    md: {
      button: "px-3 py-2 text-sm",
      container: "gap-1",
    },
    lg: {
      button: "px-4 py-3 text-base",
      container: "gap-2",
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  // Do not render when there are no pages.
  if (totalPages < 1) {
    return null;
  }

  const pageNumbers = generatePageNumbers();

  return (
    <div
      className={`flex items-center justify-center ${currentSize.container} ${className}`}
    >
      {/* Previous Button */}
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={`
          ${currentSize.button}
          border border-gray-300 rounded-md
          bg-white text-gray-700 hover:bg-gray-50
          disabled:opacity-50 disabled:cursor-not-allowed
          disabled:hover:bg-white
          transition-colors duration-200
          font-medium
        `}
        aria-label="Go to previous page"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className={`${currentSize.button} text-gray-400`}
            >
              ...
            </span>
          );
        }

        const isActive = page === currentPage;

        return (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`
              ${currentSize.button}
              border rounded-md font-medium
              transition-colors duration-200
              ${
                isActive
                  ? "border-black bg-black text-white hover:bg-blue-600"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }
            `}
            aria-label={`Go to page ${page}`}
            aria-current={isActive ? "page" : undefined}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`
          ${currentSize.button}
          border border-gray-300 rounded-md
          bg-white text-gray-700 hover:bg-gray-50
          disabled:opacity-50 disabled:cursor-not-allowed
          disabled:hover:bg-white
          transition-colors duration-200
          font-medium
        `}
        aria-label="Go to next page"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
};

// Additional utility component for pagination info
export const PaginationInfo = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  className = "",
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className={`text-sm text-gray-600 ${className}`}>
      Showing {startItem} to {endItem} of {totalItems} results (Page{" "}
      {currentPage} of {totalPages})
    </div>
  );
};

// Hook for pagination logic
export const usePagination = ({
  totalItems,
  itemsPerPage = 10,
  initialPage = 1,
}) => {
  const [currentPage, setCurrentPage] = React.useState(initialPage);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const getPageItems = (items) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return items.slice(startIndex, endIndex);
  };

  return {
    currentPage,
    totalPages,
    goToPage,
    goToNext,
    goToPrevious,
    getPageItems,
    hasNext: currentPage < totalPages,
    hasPrevious: currentPage > 1,
  };
};

export default Pagination;
