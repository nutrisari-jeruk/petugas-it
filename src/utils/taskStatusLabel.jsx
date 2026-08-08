const taskStatus = (statusTugas) => {
  switch (statusTugas) {
    case "1":
      return { label: "Belum Direspon", className: "bg-danger text-white" };
    case "2":
      return { label: "Belum Dimulai", className: "bg-pending text-white" };
    case "3":
      return { label: "Belum Selesai", className: "bg-warning text-white" };
    case "4":
      return { label: "Selesai", className: "bg-secondary text-black" };
    case "5":
      return { label: "Pending", className: "bg-pending text-black" };
    case "6":
      return { label: "Dibatalkan", className: "bg-secondary text-black" };
    case "7":
      return {
        label: "Pending (Pengerjaan IT)",
        className: "bg-warning text-white",
      };
    case "8":
      return {
        label: "Pending (Pengerjaan Vendor)",
        className: "bg-warning text-white",
      };
    case "9":
      return {
        label: "Pending (Permintaan Sparepart)",
        className: "bg-warning text-white",
      };
    default:
      return { label: "Status Invalid", className: "bg-primary text-black" };
  }
};

export default taskStatus;
