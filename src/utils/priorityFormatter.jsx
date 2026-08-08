// Objek untuk memetakan ID prioritas ke label dan kelas CSS
const priorityMappings = {
    1: { label: "Urgent", className: "text-danger" },
    2: { label: "Segera", className: "text-warning" }
  };
  
  // Fungsi untuk mendapatkan label prioritas dan kelas CSS
  export const formatPriority = (priorityId) => {
    return priorityMappings[priorityId] || { label: "Id Tidak Diketahui", className: "" };
  };