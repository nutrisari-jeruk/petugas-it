import { useState, useEffect } from "react";
import { MOCK_SKP_DATA, DEFAULT_DATE_RANGE, DEFAULT_ITEMS_PER_PAGE } from "../constants.jsx";
import fetchSkpOptions from "@/utils/fetchSkpOptions";

/**
 * Custom hook for managing SKP data state and filtering logic
 * Handles data fetching, filtering, pagination, and search functionality
 */
export const useSkpData = () => {
    // State management
    const [dateRange, setDateRange] = useState(DEFAULT_DATE_RANGE);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE);
    const [skpData, setSkpData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [skpOptions, setSkpOptions] = useState([]);

    // Initialize data on component mount
    useEffect(() => {
        const initializeData = async () => {
            setLoading(true);
            try {
                // Initialize with mock data
                setSkpData(MOCK_SKP_DATA);
                setFilteredData(MOCK_SKP_DATA);

                // Fetch SKP options
                const options = await fetchSkpOptions();
                setSkpOptions(options);
            } catch (error) {
                console.error("Error loading SKP data:", error);
            } finally {
                setLoading(false);
            }
        };

        initializeData();
    }, []);

    // Filter data whenever dependencies change
    useEffect(() => {
        let filtered = skpData;

        // Filter by date range
        if (dateRange.startDate && dateRange.endDate) {
            filtered = filtered.filter((item) => {
                const itemDate = new Date(item.date);
                const start = new Date(dateRange.startDate);
                start.setHours(0, 0, 0, 0);
                const end = new Date(dateRange.endDate);
                end.setHours(23, 59, 59, 999);
                const itemDateOnly = new Date(itemDate);
                itemDateOnly.setHours(0, 0, 0, 0);

                return itemDateOnly >= start && itemDateOnly <= end;
            });
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                (item) =>
                    item.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.skpIndicator.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredData(filtered);
        setCurrentPage(1); // Reset to first page when filtering
    }, [dateRange.startDate, dateRange.endDate, searchQuery, skpData]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = filteredData.slice(startIndex, endIndex);

    // Handler functions
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleItemsPerPageChange = (items) => {
        setItemsPerPage(items);
        setCurrentPage(1);
    };

    const resetFilters = () => {
        setDateRange(DEFAULT_DATE_RANGE);
        setSearchQuery("");
        setCurrentPage(1);
    };

    const handleExportExcel = () => {
        console.log("Exporting to Excel...");
        alert("Export to Excel functionality will be implemented");
    };

    const handleExportFullData = () => {
        console.log("Exporting full data...");
        alert("Export full data functionality will be implemented");
    };

    return {
        // State
        dateRange,
        searchQuery,
        currentPage,
        itemsPerPage,
        skpData,
        filteredData,
        currentData,
        loading,
        skpOptions,
        totalPages,
        startIndex,
        endIndex,
        // Setters
        setDateRange,
        setSearchQuery,
        // Handlers
        handlePageChange,
        handleItemsPerPageChange,
        resetFilters,
        handleExportExcel,
        handleExportFullData,
    };
};