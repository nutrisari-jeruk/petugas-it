import React from "react";

// Table configuration for SKP assessment
export const TABLE_COLUMNS = [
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

// Mock data for demonstration purposes
export const MOCK_SKP_DATA = [
    {
        id: 1,
        employeeName: "John Doe",
        division: "IT Support",
        subDivision: "Hardware Support",
        skpIndicator: "Penyelesaian Tugas Hardware",
        achievementValue: 85,
        targetValue: 80,
        date: "2024-01-15",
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
        date: "2024-01-16",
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
        date: "2024-01-17",
        status: "Belum Tercapai",
    },
];

// Default date range configuration
export const DEFAULT_DATE_RANGE = {
    startDate: `${new Date().getFullYear()}-01-01`, // January 1st of current year
    endDate: `${new Date().getFullYear()}-12-31`, // December 31st of current year
};

// Pagination options removed as they're no longer needed