const todayTaskDetail = (statusTugas, id) => {
  switch (statusTugas) {
    case "1":
      return `/detail-tugas-hari-ini-label-one/${id}`;
    case "2":
      return `/detail-tugas-hari-ini-label-two/${id}`;
    case "3":
      return `/detail-tugas-hari-ini-label-three/${id}`;
    case "4":
      return `/detail-tugas-hari-ini-label-four/${id}`;

    // Di sini kita tumpuk semua status yang mau diarahkan ke tempat yang sama
    case "5":
    case "7":
    case "8":
    case "9":
      return `/detail-tugas-hari-ini-label-five/${id}`;

    case "6":
      return `/detail-tugas-hari-ini-label-six/${id}`;

    default:
      return `/`;
  }
};

export default todayTaskDetail;
