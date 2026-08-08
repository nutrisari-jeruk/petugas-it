import {
  Lucide,
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "@/base-components";
import { useState, useEffect } from "react";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { useNavigate } from "react-router-dom";
import todayTaskDetail from "@/utils/todayTaskDetail";
import { formatPriority } from "@/utils/priorityFormatter";
import getIconName from "@/utils/customIconByTask";
import taskStatus from "@/utils/taskStatusLabel";

function Main() {
  const navigate = useNavigate();
  const [todayTasks, setTodayTasks] = useState([]); // Mengubah nama variabel
  const [tasksForToday, setTasksForToday] = useState([]); // state untuk tugas hari ini
  const [previousTasks, setPreviousTasks] = useState([]); // State untuk tugas hari sebelumnya

  useEffect(() => {
    const fetchTodayTasks = async () => {
      const pegawaiId = localStorage.getItem("pegawaiId");
      if (!pegawaiId) {
        console.error("Pegawai ID tidak ditemukan");
        return;
      }

      try {
        const response = await axiosInstanceSecondary.get(
          `/ticket?petugas=${pegawaiId}&type=total`
        );

        const currentDay = new Date().toDateString();
        const allTasks = response.data.data;

        const tasksForToday = allTasks.filter(
          (task) => new Date(task.created_at).toDateString() === currentDay
        );
        const tasksForPrevious = allTasks.filter(
          (task) => new Date(task.created_at).toDateString() !== currentDay
        );

        setTodayTasks(allTasks);
        setTasksForToday(tasksForToday);
        setPreviousTasks(tasksForPrevious);
      } catch (error) {
        console.error("Error fetching today's tasks:", error);
      }
    };

    fetchTodayTasks();
  }, []);

  const redirectToHome = () => {
    navigate("/");
  };

  const redirectToDetailPendingTask = () => {
    navigate("/detail-tugas-pending");
  };

  const redirectToDetailFinishedTask = () => {
    navigate("/detail-tugas-selesai");
  };

  const handleTaskClick = (task) => {
    const path = todayTaskDetail(task.status_tugas, task.id);
    navigate(path);
  };

  const handleTabChange = (selectedIndex) => {
    switch (selectedIndex) {
      case 1: // Index tab "Pending"
        navigate("/list-tugas-pending");
        break;
      case 2: // Index tab "Selesai"
        navigate("/list-tugas-selesai");
        break;
      default:
        break;
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">List Tugas Hari Ini</h2>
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
        {/* BEGIN: Side Menu */}
        <TabGroup
          onChange={handleTabChange}
          className="col-span-12 lg:col-span-12 2xl:col-span-12"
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
            <TabPanel>
              <p>Hari Ini</p>
              <div className="scrollbar-hidden pr-1 pt-1 mt-4">
                {tasksForToday.length > 0 ? (
                  tasksForToday.map((task) => {
                    const { label: priorityLabel, className: priorityClass } =
                      formatPriority(task.prioritas);
                    const iconName = getIconName(task.nama_tugas);
                    const {
                      label: taskStatusLabel,
                      className: taskStatusClass,
                    } = taskStatus(task.status_tugas);

                    return (
                      <div
                        key={task.id}
                        className="intro-x cursor-pointer box relative flex items-center p-5 mb-5"
                        onClick={() => handleTaskClick(task)}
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
                        <div
                          className={`w-15 h-5 p-2 flex items-center justify-center absolute top-0 right-0 text-xs rounded-full ${taskStatusClass} font-medium`}
                        >
                          {taskStatusLabel}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center">Tidak ada tugas untuk hari ini.</p>
                )}
              </div>
              <p>Riwayat Tugas Bulan Ini</p>
              <div className="scrollbar-hidden pr-1 pt-1 mt-4">
                {previousTasks.length > 0 ? (
                  previousTasks.map((task) => {
                    const { label: priorityLabel, className: priorityClass } =
                      formatPriority(task.prioritas);
                    const iconName = getIconName(task.nama_tugas);
                    const {
                      label: taskStatusLabel,
                      className: taskStatusClass,
                    } = taskStatus(task.status_tugas);

                    return (
                      <div
                        key={task.id}
                        className="intro-x cursor-pointer box relative flex items-center p-5 mb-5"
                        onClick={() => handleTaskClick(task)}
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
                        <div
                          className={`w-15 h-5 p-2 flex items-center justify-center absolute top-0 right-0 text-xs rounded-full ${taskStatusClass} font-medium`}
                        >
                          {taskStatusLabel}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center">
                    Tidak ada tugas dari hari sebelumnya.
                  </p>
                )}
              </div>
            </TabPanel>
            <TabPanel>
            </TabPanel>
            <TabPanel>{/* Tab list tugas hari ini selesai */}</TabPanel>
          </TabPanels>
        </TabGroup>
        {/* END: Side Menu */}
      </div>
    </>
  );
}

export default Main;
