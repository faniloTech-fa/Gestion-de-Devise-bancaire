import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [...Array(totalPages).keys()].map((n) => n + 1);

  return (
    <div className="flex justify-center items-center gap-2 mt-4">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded-md border ${
            currentPage === page
              ? "bg-blue-500 text-white"
              : "bg-white text-blue-600 hover:bg-blue-100"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
