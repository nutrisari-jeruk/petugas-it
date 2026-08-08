import React from "react";
import PropTypes from "prop-types";
import { Lucide } from "@/base-components";

/**
 * DataTable component for displaying SKP assessment data
 * Handles table rendering with loading states and empty data
 */
const DataTable = ({ columns, data, loading }) => {
    return (
        <div className="intro-y box mt-5">
            <div className="overflow-x-auto">
                <table className="table table-striped">
                    <thead>
                        <tr className="bg-slate-700 text-white">
                            {columns.map((column, index) => (
                                <th key={index} className="whitespace-nowrap">
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-4">
                                    <div className="flex items-center justify-center">
                                        <Lucide icon="Loader" className="w-5 h-5 animate-spin mr-2" />
                                        Loading...
                                    </div>
                                </td>
                            </tr>
                        ) : data.length > 0 ? (
                            data.map((item) => (
                                <tr key={item.id}>
                                    {columns.map((column, index) => (
                                        <td key={index}>
                                            {column.cell({ getValue: () => item[column.accessorKey] })}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-4 text-slate-500">
                                    Tidak ada data yang ditemukan
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

DataTable.propTypes = {
    columns: PropTypes.arrayOf(
        PropTypes.shape({
            header: PropTypes.string.isRequired,
            accessorKey: PropTypes.string.isRequired,
            cell: PropTypes.func.isRequired,
        })
    ).isRequired,
    data: PropTypes.arrayOf(PropTypes.object).isRequired,
    loading: PropTypes.bool.isRequired,
};

export default DataTable;