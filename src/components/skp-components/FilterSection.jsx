import React from "react";
import PropTypes from "prop-types";
import { Lucide } from "@/base-components";

/**
 * FilterSection component for SKP assessment filtering
 * Handles date range, search, and action buttons
 */
const FilterSection = ({
    dateRange,
    setDateRange,
    searchQuery,
    setSearchQuery,
    onExportExcel,
    onExportFullData,
    onResetFilters,
    filteredDataLength,
    startIndex,
    endIndex
}) => {
    return (
        <div className="intro-y box p-5 mt-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-5 items-end">
                {/* Date Range */}
                <div>
                    <label className="form-label">Tanggal Awal</label>
                    <input
                        type="date"
                        value={dateRange.startDate}
                        onChange={(e) =>
                            setDateRange({ ...dateRange, startDate: e.target.value })
                        }
                        className="form-control"
                    />
                </div>
                <div>
                    <label className="form-label">Tanggal Akhir</label>
                    <input
                        type="date"
                        value={dateRange.endDate}
                        onChange={(e) =>
                            setDateRange({ ...dateRange, endDate: e.target.value })
                        }
                        className="form-control"
                    />
                </div>

                {/* Action Buttons */}
                <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={onExportExcel}
                            className="btn btn-primary flex items-center"
                        >
                            <Lucide icon="FileText" className="w-4 h-4 mr-2" />
                            Export ke Excel
                        </button>
                        <button
                            onClick={onExportFullData}
                            className="btn btn-success flex items-center text-white"
                        >
                            <Lucide icon="Download" className="w-4 h-4 mr-2" />
                            Export Seluruh Data SKP
                        </button>
                        <button
                            onClick={onResetFilters}
                            className="btn btn-secondary flex items-center"
                        >
                            <Lucide icon="RotateCcw" className="w-4 h-4 mr-2" />
                            Reset Filter
                        </button>
                    </div>
                </div>
            </div>

            {/* Search and Results Info */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-slate-500">
                    Menampilkan {filteredDataLength} data
                </div>
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        placeholder="Pencarian"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-control w-56"
                    />
                    <Lucide icon="Search" className="w-5 h-5 text-slate-400" />
                </div>
            </div>
        </div>
    );
};

FilterSection.propTypes = {
    dateRange: PropTypes.shape({
        startDate: PropTypes.string.isRequired,
        endDate: PropTypes.string.isRequired,
    }).isRequired,
    setDateRange: PropTypes.func.isRequired,
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
    onExportExcel: PropTypes.func.isRequired,
    onExportFullData: PropTypes.func.isRequired,
    onResetFilters: PropTypes.func.isRequired,
    filteredDataLength: PropTypes.number.isRequired,
    // startIndex and endIndex props removed as they're no longer needed
    startIndex: PropTypes.number,
    endIndex: PropTypes.number,
};

export default FilterSection;