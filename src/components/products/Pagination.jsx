
import React from "react";

function Pagination({
    currentPage,
    totalPages,
    onPageChange
}) {

    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="flex items-center justify-center gap-2 mt-8">

            {/* Previous Button */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 0}
                className="px-4 py-2 text-sm border rounded-md
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-slate-100 transition"
            >
                Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index}
                    onClick={() => onPageChange(index)}
                    className={`px-4 py-2 text-sm border rounded-md transition
                    ${
                        currentPage === index
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                >
                    {index + 1}
                </button>
            ))}

            {/* Next Button */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages - 1}
                className="px-4 py-2 text-sm border rounded-md
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-slate-100 transition"
            >
                Next
            </button>

        </div>
    );
}

export default Pagination;
