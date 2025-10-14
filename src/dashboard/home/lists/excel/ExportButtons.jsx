// src/components/ExportButtons.jsx
import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ExportButtons = ({ data, filename = "expenses" }) => {
  const [showMenu, setShowMenu] = useState(false);

  if (!data || data.length === 0) {
    return (
      <div className="ml-4 mt-2 text-gray-500 text-sm">
        No data to export
      </div>
    );
  }

  const dateStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  // Format data for user-friendly export
  const formattedData = data.map((exp) => ({
    Username: exp.username || "—",
    Category: exp.categoryName || "—",
    Details: exp.details || "—",
    "Amount (Rs)": exp.amount ? Number(exp.amount).toLocaleString() : 0,
    "Expense Date": exp.expense_date
      ? new Date(exp.expense_date).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : exp.created_at
      ? new Date(exp.created_at).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—",
    "List Name": exp.list_name || "—",
  }));

  const handleExportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, `${filename}_expenses_${dateStr}.xlsx`);
    setShowMenu(false);
  };

  const handleExportCSV = () => {
    const csvContent = [
      Object.keys(formattedData[0]).join(","), // headers
      ...formattedData.map((row) =>
        Object.values(row)
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `${filename}_expenses_${dateStr}.csv`);
    setShowMenu(false);
  };

  return (
    <div className="relative inline-block ml-4 mt-2">
      {/* Main Export Button */}
      <button
        onClick={() => setShowMenu((prev) => !prev)}
        className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded hover:bg-purple-700 transition flex items-center gap-2"
      >
        Export
      </button>

     {/* Dropdown Menu */}
    {showMenu && (
      <div
        className="absolute left-0 mt-2 w-36 bg-white border border-gray-200 rounded shadow-lg z-50"
        onMouseLeave={() => setShowMenu(false)}
      >
        <button
          onClick={handleExportExcel}
          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition"
        >
          Excel
        </button>
        <button
          onClick={handleExportCSV}
          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition"
        >
          CSV
        </button>
      </div>
    )}

    </div>
  );
};

export default ExportButtons;
