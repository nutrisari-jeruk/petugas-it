import React, { useState, useEffect } from "react";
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

function Main() {
  const navigate = useNavigate();
  const [pendingTasks, setPendingTasks] = useState([]);

  useEffect(() => {
    const fetchPendingTasks = async () => {
      const pegawaiId = localStorage.getItem("pegawaiId");
      if (!pegawaiId) {
        console.error("Pegawai ID tidak ditemukan");
        return;
      }

      try {
        const response = await axiosInstanceSecondary.get(
          `/ticket?petugas=${pegawaiId}&type=pending`
        );
        setPendingTasks(response.data.data);
      } catch (error) {
        console.error("Error fetching pending tasks:", error);
      }
    };

    fetchPendingTasks();
  }, []);

  const redirectToHome = () => {
    navigate("/");
  };

  const redirectToDetailPendingTask = (taskId) => {
    navigate(`/detail-tugas-pending/${taskId}`);
  };

  const handleTabChange = (selectedIndex) => {
    switch (selectedIndex) {
      case 0: // Index tab "Hari Ini"
        navigate("/list-tugas-hari-ini");
        break;
      case 2: // Index tab "Selesai"
        navigate("/list-tugas-selesai");
        break;
      default:
        break;
    }
  };

  const statusLabelMap = {
    5: "Pending",
    7: "Pending (Pengerjaan IT)",
    8: "Pending (Pengerjaan Vendor)",
    9: "Pending (Permintaan Sparepart)",
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">List Tugas Pending</h2>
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

      <div className="grid grid-cols-12 gap-5 mt-5">
        <TabGroup
          className="col-span-12 lg:col-span-12 2xl:col-span-12"
          onChange={handleTabChange}
          selectedIndex={1}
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
                <Tab className="w-full py-2" tag="button">
                  Selesai
                </Tab>
              </TabList>
            </div>
          </div>
          <TabPanels className="mt-5">
            <TabPanel>{/* Tab list tugas hari ini kosong */}</TabPanel>
            <TabPanel>
              <div className="scrollbar-hidden pr-1 pt-1 mt-4">
                {pendingTasks.length > 0 ? (
                  pendingTasks.map((task) => {
                    const { label: priorityLabel, className: priorityClass } =
                      formatPriority(task.prioritas);
                    const iconName = getIconName(task.nama_tugas);

                    return (
                      <div
                        key={task.id}
                        className="intro-x cursor-pointer box relative flex items-center p-5 mb-5"
                        onClick={() => redirectToDetailPendingTask(task.id)}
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
                        <div className="w-15 h-5 p-2 flex items-center justify-center absolute top-0 right-0 text-xs rounded-full bg-warning text-white font-medium">
                          {statusLabelMap[task.status_tugas] ||
                            "Status tidak dikenal"}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center">Data belum lengkap.</p>
                )}
              </div>
            </TabPanel>
            <TabPanel>{/* Tab list tugas selesai kosong */}</TabPanel>
          </TabPanels>
        </TabGroup>
      </div>
    </>
  );
}

export default Main;
