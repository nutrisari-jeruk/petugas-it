import React from "react";
import PropTypes from "prop-types";
import { Lucide } from "@/base-components";

/**
 * Pagination component for SKP assessment data
 * Handles page navigation and items per page selection
 */
const Pagination = ({
    currentPage,
    totalPages,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange,
    paginationOptions
}) => {
    // Don't render pagination if there's only one page or less
    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="intro-y flex flex-wrap sm:flex-row sm:flex-nowrap items-center justify-center p-5">
            <nav className="w-full sm:w-auto sm:mr-auto">
                <ul className="pagination">
                    <li className="page-item">
                        <button
                            className="page-link"
                            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                        >
                            <Lucide icon="ChevronLeft" className="w-4 h-4" />
                        </button>
                    </li>
                    <li className="page-item active">
                        <span className="page-link">{currentPage}</span>
                    </li>
                    <li className="page-item">
                        <button
                            className="page-link"
                            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                        >
                            <Lucide icon="ChevronRight" className="w-4 h-4" />
                        </button>
                    </li>
                </ul>
            </nav>
            <select
                className="w-20 form-select box mt-3 sm:mt-0"
                value={itemsPerPage}
                onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            >
                {paginationOptions.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
};

Pagination.propTypes = {
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    itemsPerPage: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
    onItemsPerPageChange: PropTypes.func.isRequired,
    paginationOptions: PropTypes.arrayOf(PropTypes.number).isRequired
};

// Default props
Pagination.defaultProps = {
    paginationOptions: [10, 25, 35, 50]
};

export default Pagination;