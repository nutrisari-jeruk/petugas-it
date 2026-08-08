import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import {
  Lucide,
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "@/base-components";
import { formatPriority } from "@/utils/priorityFormatter";
import getIconName from "@/utils/customIconByTask";
import * as XLSX from "xlsx";

// React DatePicker
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function Main() {
  const navigate = useNavigate();

  // State
  const [finishedTasks, setFinishedTasks] = useState([]);
  // Mengatur nilai default startDate menjadi 1 Januari tahun ini
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), 0, 1));
  // Mengatur nilai default endDate menjadi 31 Desember tahun ini
  const [endDate, setEndDate] = useState(new Date(new Date().getFullYear(), 11, 31));
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTasks, setFilteredTasks] = useState([]);

  // Fetch data "tugas selesai"
  useEffect(() => {
    const pegawaiId = localStorage.getItem("pegawaiId");
    if (!pegawaiId) {
      console.error("Pegawai ID tidak ditemukan");
      return;
    }

    const fetchFinishedTasks = async () => {
      try {
        const response = await axiosInstanceSecondary.get(
          `/ticket?petugas=${pegawaiId}&type=selesai`
        );
        setFinishedTasks(response.data.data);
        // Remove this line since filtering will be handled by the useEffect below
        // setFilteredTasks(response.data.data);
      } catch (error) {
        console.error("Error fetching finished tasks:", error);
      }
    };

    fetchFinishedTasks();
  }, []);

  // Filter setiap kali startDate, endDate, atau searchQuery berubah
  useEffect(() => {
    let filtered = finishedTasks;

    // Filter by date range - always apply if we have dates
    if (startDate && endDate) {
      filtered = filtered.filter((task) => {
        const taskDate = new Date(task.created_at);
        // Ensure we're comparing dates properly by setting time to start/end of day
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        const taskDateOnly = new Date(taskDate);
        taskDateOnly.setHours(0, 0, 0, 0);
        
        return taskDateOnly >= start && taskDateOnly <= end;
      });
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (task) =>
          task.no_ticket.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.nama_ruang.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTasks(filtered);
  }, [startDate, endDate, searchQuery, finishedTasks]);

  // Navigasi
  const redirectToHome = () => {
    navigate("/");
  };

  const redirectToDetailFinishedTask = (taskId) => {
    navigate(`/detail-tugas-selesai/${taskId}`);
  };

  const handleTabChange = (selectedIndex) => {
    switch (selectedIndex) {
      case 0:
        navigate("/list-tugas-hari-ini");
        break;
      case 1:
        navigate("/list-tugas-pending");
        break;
      default:
        break;
    }
  };

  // Export Excel
  const exportToExcel = () => {
    const dataToExport = filteredTasks.map((task) => ({
      "No Ticket": task.no_ticket,
      Ruangan: task.nama_ruang,
      "Jenis Tugas": task.nama_tugas,
      "Tanggal Ditugaskan": task.created_at,
      Status: "Selesai",
    }));

    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Tugas Selesai");
    XLSX.writeFile(wb, "tugas_selesai.xlsx");
  };

  // Clear filter
  const clearFilter = () => {
    setStartDate(null);
    setEndDate(null);
    setSearchQuery("");
  };

  return (
    <>
      {/* Bagian judul & tombol kanan */}
      <div className="flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">List Tugas Selesai</h2>
        <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
          <button className="btn btn-dark shadow-md mr-2">
            <Lucide icon="Briefcase" className="w-4 h-4 mr-2" /> Bawa / Cek
            Barang
          </button>
          <button
            onClick={redirectToHome}
            className="btn btn-primary shadow-md"
          >
            <Lucide icon="Home" className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Menampilkan jumlah hasil filter */}
      <div className="mt-4 text-sm font-medium text-black">
        {filteredTasks.length > 0
          ? `Total tugas yang telah selesai sesuai filter tanggal adalah ${filteredTasks.length}`
          : "Tidak ada data yang sesuai dengan filter."}
      </div>

      {/* Tambahkan keterangan "Total tugas yang diselesaikan  pada $start date s.d $end date adalah" */}

      {/* 
        Bagian Filter:
        - Untuk layar kecil (mobile) -> grid-cols-2
        - Untuk layar sm ke atas -> grid-cols-4
      */}
      <div className="grid grid-cols-4 gap-3 mt-5 sm:grid-cols-4 sm:gap-5">
        {/* Kolom Start Date */}
        <div>
          <label className="block text-sm text-slate-600 mb-1">Tgl. Awal</label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Pilih Tanggal Mulai"
            className="form-control w-full"
            dateFormat="dd-MM-yyyy"
            isClearable
            popperClassName="z-50"
          />
        </div>

        {/* Kolom End Date */}
        <div>
          <label className="block text-sm text-slate-600 mb-1">
            Tgl. Akhir
          </label>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="Pilih Tanggal Selesai"
            className="form-control w-full"
            dateFormat="dd-MM-yyyy"
            isClearable
            popperClassName="z-50"
          />
        </div>

        {/* Kolom Clear Filter */}
        <div className="flex items-end">
          <button
            onClick={clearFilter}
            className="btn btn-outline-danger w-full"
          >
            Hapus Filter
          </button>
        </div>

        {/* Kolom Export Excel */}
        <div className="flex items-end">
          <button onClick={exportToExcel} className="btn btn-primary w-full">
            <Lucide icon="FileText" className="w-4 h-4 mr-2" />
            Export Excel
          </button>
        </div>
      </div>

      {/* Tabs Hari Ini | Pending | Selesai */}
      <div className="grid grid-cols-12 gap-5 mt-5">
        <TabGroup
          className="col-span-12"
          selectedIndex={2}
          onChange={handleTabChange}
        >
          <div className="pr-1">
            <div className="box p-2">
              <TabList className="nav-pills">
                <Tab className="w-full py-2" tag="button">
                  Hari Ini
                </Tab>
                <Tab className="w-full py-2" tag="button">
                  Pending
                </Tab>
                <Tab className="w-full py-2 active" tag="button">
                  Selesai
                </Tab>
              </TabList>
            </div>
          </div>
          <TabPanels className="mt-5">
            <TabPanel>{/* Konten Tab Hari Ini */}</TabPanel>
            <TabPanel>{/* Konten Tab Pending */}</TabPanel>
            <TabPanel>
              <div className="scrollbar-hidden pr-1 pt-1 mt-4 relative">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => {
                    const { label: priorityLabel, className: priorityClass } =
                      formatPriority(task.prioritas);
                    const iconName = getIconName(task.nama_tugas);

                    return (
                      <div
                        key={task.id}
                        className="intro-x cursor-pointer box relative flex items-center p-5 mb-5"
                        onClick={() => redirectToDetailFinishedTask(task.id)}
                      >
                        <div className="w-12 h-12 flex-none image-fit mr-1">
                          <Lucide icon={iconName} className="w-11 h-11" />
                        </div>
                        <div className="ml-2 overflow-hidden">
                          <div className="flex items-center">
                            <span className="font-medium">
                              {task.no_ticket}
                            </span>
                            <span className={`text-xs ${priorityClass} ml-2`}>
                              {priorityLabel}
                            </span>
                          </div>
                          <div className="w-full truncate text-slate-500 mt-0.5">
                            {task.nama_ruang}
                          </div>
                          <div className="w-full truncate text-slate-500 mt-0.5">
                            {task.created_at}
                          </div>
                        </div>
                        <div className="w-15 h-5 p-2 flex items-center justify-center absolute top-0 right-0 text-xs rounded-full bg-secondary text-black font-medium">
                          Selesai
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center">Data belum lengkap.</p>
                )}
              </div>
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </div>
    </>
  );
}

export default Main;
