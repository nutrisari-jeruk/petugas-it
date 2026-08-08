import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { getFormattedName } from "@/utils/userData";
import { Lucide, Alert } from "@/base-components";

function Main() {
  const navigate = useNavigate();
  const formattedName = getFormattedName();
  const [totalToday, setTotalToday] = useState(0);
  const [notRespondedToday, setNotRespondedToday] = useState(0);
  const [totalPending, setTotalPending] = useState(0);
  const [totalAll, setTotalAll] = useState(0);

  useEffect(() => {
    const pegawaiId = localStorage.getItem("pegawaiId");

    const fetchData = async () => {
      if (pegawaiId) {
        try {
          // Get data pencapaian hari ini
          const notResponseToday = await axiosInstanceSecondary.get(
            `/ticket?petugas=${pegawaiId}&type=today`
          );
          setNotRespondedToday(notResponseToday.data.total);

          // Get data pencapaian hari ini
          const responseToday = await axiosInstanceSecondary.get(
            `/ticket?petugas=${pegawaiId}&type=finish_today`
          );
          setTotalToday(responseToday.data.total);

          // Get data pending
          const responsePending = await axiosInstanceSecondary.get(
            `/ticket?petugas=${pegawaiId}&type=pending`
          );
          setTotalPending(responsePending.data.total);

          // Get total pencapaian
          const responseTotal = await axiosInstanceSecondary.get(
            `/ticket?petugas=${pegawaiId}&type=finished_this_year`
          );
          setTotalAll(responseTotal.data.total);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, []);

  const redirectToTodayTasks = () => {
    navigate("/list-tugas-hari-ini");
  };

  const redirectToPendingTasks = () => {
    navigate("/list-tugas-pending");
  };

  const redirectToFinishedTasks = () => {
    navigate("/list-tugas-selesai");
  };

  const redirectToCheckItems = () => {
    navigate("/path-ke-halaman-tujuan");
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 2xl:col-span-12">
        <div className="grid grid-cols-12 gap-6">
          {/* BEGIN: General Report */}
          <div className="col-span-12 mt-8">
            <div className="flex items-center h-10">
              <h2 className="text-lg font-medium truncate mr-5">
                Hai, <span className="text-primary">{formattedName} !</span>
              </h2>
              <a href="" className="ml-auto flex items-center text-primary">
                <Lucide icon="RefreshCcw" className="w-4 h-4 mr-3" /> Reload
                Data
              </a>
            </div>
            {/* Alert untuk memberitahu bahwa petugas memiliki tugas status pending mendekati deadline */}
            {/* <Alert className="alert-outline-danger flex items-center mt-2 mb-2">
              <Lucide icon="AlertOctagon" className="w-6 h-6 mr-2" />{" "}
              <strong className="mr-1">Status Merah!</strong>Total 3 tugas
              pending.
            </Alert> */}
            <div className="grid grid-cols-12 gap-6 mt-5">
              <div
                className="col-span-12 sm:col-span-6 xl:col-span-6 intro-y"
                onClick={redirectToTodayTasks}
              >
                <div className="report-box">
                  <div className="box p-5">
                    <div className="flex">
                      <Lucide
                        icon="DownloadCloud"
                        className="report-box__icon"
                      />
                      <div className="ml-auto">
                        <Lucide icon="ArrowUpRight" className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-3xl font-medium leading-8 mt-6">
                      {notRespondedToday}
                    </div>
                    <div className="text-base text-slate-500 mt-1">
                      <strong>Belum Direspon</strong> (Hari Ini)
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-span-12 sm:col-span-6 xl:col-span-6 intro-y"
                onClick={redirectToTodayTasks}
              >
                <div className="report-box">
                  <div className="box p-5">
                    <div className="flex">
                      <Lucide
                        icon="DownloadCloud"
                        className="report-box__icon"
                      />
                      <div className="ml-auto">
                        <Lucide icon="ArrowUpRight" className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-3xl font-medium leading-8 mt-6">
                      {totalToday}
                    </div>
                    <div className="text-base text-slate-500 mt-1">
                      <strong>Capaian Tugas</strong> (Hari Ini)
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-span-12 sm:col-span-6 xl:col-span-6 intro-y"
                onClick={redirectToPendingTasks}
              >
                <div className="report-box">
                  <div className="box p-5">
                    <div className="flex">
                      <Lucide
                        icon="PauseCircle"
                        className="report-box__icon text-yellow-500"
                      />
                      <div className="ml-auto">
                        <Lucide icon="ArrowUpRight" className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-3xl font-medium leading-8 mt-6">
                      {totalPending}
                    </div>
                    <div className="text-base text-slate-500 mt-1">
                      <strong>Tugas Pending</strong> (Seluruhnya)
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-span-12 sm:col-span-6 xl:col-span-6 intro-y"
                onClick={redirectToFinishedTasks}
              >
                <div className="report-box">
                  <div className="box p-5">
                    <div className="flex">
                      <Lucide
                        icon="CheckSquare"
                        className="report-box__icon text-green-500"
                      />
                      <div className="ml-auto">
                        <Lucide icon="ArrowUpRight" className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-3xl font-medium leading-8 mt-6">
                      {totalAll}
                    </div>
                    <div className="text-base text-slate-500 mt-1">
                      <strong>Total Capaian</strong> (Tahun Ini)
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-6 mt-10 intro-y">
              <button
                className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-dark w-full mr-1 zoom-in"
                onClick={redirectToCheckItems}
              >
                <Lucide icon="Briefcase" className="w-4 h-4 mr-2" /> Bawa / Cek
                Barang
              </button>
            </div>
          </div>
          {/* END: General Report */}
        </div>
      </div>
    </div>
  );
}

export default Main;
