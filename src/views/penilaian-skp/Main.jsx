import React, { useState, useEffect } from "react";
import { Lucide } from "@/base-components";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import fetchSkpOptions from "@/utils/fetchSkpOptions";
import { DataTable, FilterSection } from "@/components/skp-components";
// Pagination import removed

function Main() {
    const [dateRange, setDateRange] = useState({
        startDate: `${new Date().getFullYear()}-01-01`, // 1 Januari tahun berjalan
        endDate: `${new Date().getFullYear()}-12-31`, // 31 Desember tahun berjalan
    });
    // Filter divisi dan petugas telah dihapus sesuai permintaan
    const [searchQuery, setSearchQuery] = useState("");
    // Pagination states removed
    const [skpData, setSkpData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [skpOptions, setSkpOptions] = useState([]);
    // State untuk divisions dan subDivisions telah dihapus

    // Define table columns configuration - simplified to only show Indikator SKP and Jumlah Capaian
    const columns = [
        {
            header: "Indikator SKP",
            accessorKey: "employeeName",
            cell: (props) => <span className="font-medium">{props.getValue()}</span>,
        },
        {
            header: "Jumlah Capaian",
            accessorKey: "division",
            cell: (props) => props.getValue(),
        }
    ];

    // Mock data for demonstration
    const mockSkpData = [
        {
            id: 1,
            employeeName: "John Doe",
            division: "IT Support",
            subDivision: "Hardware Support",
            skpIndicator: "Penyelesaian Tugas Hardware",
            achievementValue: 85,
            targetValue: 80,
            date: "2025-01-15",
            status: "Tercapai",
        },
        {
            id: 2,
            employeeName: "Jane Smith",
            division: "Network Administration",
            subDivision: "Network Infrastructure",
            skpIndicator: "Maintenance Jaringan",
            achievementValue: 92,
            targetValue: 85,
            date: "2025-01-16",
            status: "Tercapai",
        },
        {
            id: 3,
            employeeName: "Bob Johnson",
            division: "System Administration",
            subDivision: "Security Management",
            skpIndicator: "Implementasi Keamanan",
            achievementValue: 78,
            targetValue: 80,
            date: "2025-01-17",
            status: "Belum Tercapai",
        },
    ];

    useEffect(() => {
        // Initialize data with mock data as fallback
        setSkpData(mockSkpData);
        setFilteredData(mockSkpData);
        
        // Fetch SKP options
        const loadSkpData = async () => {
            setLoading(true);
            try {
                // Fetch SKP options
                const options = await fetchSkpOptions();
                setSkpOptions(options);
                
                if (options && options.length > 0) {
                    // Transform options to match the table structure
                    const formattedData = options.map((option, index) => {
                        // Simulasi data capaian (dalam implementasi nyata, ini akan diambil dari API)
                        const achievementCount = Math.floor(Math.random() * 100);
                        const targetValue = 80;
                        
                        return {
                            id: index + 1,
                            employeeName: option.label,
                            division: achievementCount,
                            targetValue: targetValue,
                            date: new Date().toISOString().split('T')[0],
                            status: (achievementCount >= targetValue) ? "Tercapai" : "Belum Tercapai",
                            parent_id: option.parent_id
                        };
                    });
                    
                    setSkpData(formattedData);
                    setFilteredData(formattedData);
                }
            } catch (error) {
                console.error("Error loading SKP data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadSkpData();
    }, []);

    // Filter setiap kali startDate, endDate, atau searchQuery berubah
    useEffect(() => {
        let filtered = skpData;

        // Filter by date range - always apply if we have dates
        if (dateRange.startDate && dateRange.endDate) {
            filtered = filtered.filter((item) => {
                const itemDate = new Date(item.date);
                // Ensure we're comparing dates properly by setting time to start/end of day
                const start = new Date(dateRange.startDate);
                start.setHours(0, 0, 0, 0);
                const end = new Date(dateRange.endDate);
                end.setHours(23, 59, 59, 999);
                const itemDateOnly = new Date(itemDate);
                itemDateOnly.setHours(0, 0, 0, 0);

                return itemDateOnly >= start && itemDateOnly <= end;
            });
        }

        // Filter divisi dan petugas telah dihapus

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                (item) => {
                    const kategori = item.parent_id === 1 ? "hardware" :
                                   item.parent_id === 2 ? "jaringan" :
                                   item.parent_id === 3 ? "software" : "lainnya";
                    
                    return item.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           kategori.includes(searchQuery.toLowerCase()) ||
                           item.status.toLowerCase().includes(searchQuery.toLowerCase());
                }
            );
        }

        setFilteredData(filtered);
    }, [dateRange.startDate, dateRange.endDate, searchQuery, skpData]);

    // No pagination logic needed - display all data
    const currentData = filteredData; // Use all filtered data

    const handleExportExcel = () => {
        // Implementation for Excel export
        console.log("Exporting to Excel...");
        alert("Export to Excel functionality will be implemented");
    };

    const handleExportFullData = () => {
        // Implementation for full data export
        console.log("Exporting full data...");
        alert("Export full data functionality will be implemented");
    };

    const resetFilters = () => {
        setDateRange({ startDate: "", endDate: "" });
        setSearchQuery("");
    };

    return (
        <>
            <div className="intro-y flex items-center mt-8">
                <h2 className="text-lg font-medium mr-auto">Penilaian SKP</h2>
            </div>

            {/* Filter Section */}
            <FilterSection
                dateRange={dateRange}
                setDateRange={setDateRange}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onExportExcel={handleExportExcel}
                onExportFullData={handleExportFullData}
                onResetFilters={resetFilters}
                filteredDataLength={filteredData.length}
                startIndex={0}
                endIndex={filteredData.length}
            />

            {/* Data Table */}
            <DataTable
                columns={columns}
                data={currentData}
                loading={loading}
            />

            {/* Pagination removed */}
        </>
    );
}

export default Main;