// File: Main.jsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { Lucide } from "@/base-components";
import { formatPriority } from "@/utils/priorityFormatter";
import { renderBase64Image } from "@/utils/base64ImageViewer";
import { getDeviceNumber } from "@/utils/separatedDevicesNumber";
import FormFieldView from "@/components/form-field-view/main";

// 1) Impor fungsi pengecekan tgl_respon
import { checkTglRespon } from "@/utils/checkTglRespon";

function Main() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [deviceNumber, setDeviceNumber] = useState("");
  const [taskDetails, setTaskDetails] = useState(null);
  const [priorityLabel, setPriorityLabel] = useState("");
  const [priorityClass, setPriorityClass] = useState("");

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        const response = await axiosInstanceSecondary.get(
          `/penugasan/detail/${id}`
        );
        const data = response.data.data[0];
        setTaskDetails(data);

        // Setelah taskDetails dimuat, terjemahkan prioritas
        const { label, className } = formatPriority(data.prioritas);
        setPriorityLabel(label);
        setPriorityClass(className);

        // Ambil nomor perangkat
        const deviceNum = await getDeviceNumber(id);
        setDeviceNumber(deviceNum);

        // 2) Panggil fungsi pengecekan tgl_respon
        checkTglRespon(data, navigate, id);
      } catch (error) {
        console.error("Error fetching task details:", error);
      }
    };

    fetchTaskDetails();
  }, [id, navigate]);

  // Fungsi untuk mendapatkan nama tugas utama
  const getMainTaskName = () => {
    if (taskDetails && taskDetails.detail_tugas) {
      const mainTask = taskDetails.detail_tugas.find(
        (tugas) => tugas.parent_id === null
      );
      return mainTask ? mainTask.nama : "";
    }
    return "";
  };

  // Fungsi untuk mendapatkan nama tugas (Jenis & Sub Jenis)
  const getDetailTaskNames = () => {
    if (taskDetails && taskDetails.detail_tugas) {
      return taskDetails.detail_tugas.map((task) => task.nama).join(" -> ");
    }
    return "";
  };

  // Fungsi untuk mendapatkan nama petugas yang bertanggung jawab dan yang bukan
  const getPetugasByResponsibility = () => {
    if (!taskDetails || !taskDetails.respon_petugas)
      return { penanggungJawab: [], bukanPenanggungJawab: [] };

    const penanggungJawab = taskDetails.respon_petugas.filter(
      (petugas) => petugas.tanggung_jawab === 1
    );
    const bukanPenanggungJawab = taskDetails.respon_petugas.filter(
      (petugas) => petugas.tanggung_jawab === 0
    );

    return { penanggungJawab, bukanPenanggungJawab };
  };

  // Pastikan untuk menangani kasus ketika data belum dimuat
  if (!taskDetails) {
    return <div>Loading...</div>;
  }

  const redirectToTaskManagement = () => {
    navigate("/list-tugas-hari-ini");
  };

  const { penanggungJawab, bukanPenanggungJawab } =
    getPetugasByResponsibility();

  return (
    <>
      <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">Detail Tugas Selesai</h2>
        <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
          <button
            className="btn btn-primary shadow-md"
            onClick={redirectToTaskManagement}
          >
            <Lucide icon="CornerDownLeft" className="w-4 h-4 mr-2" /> Kembali
          </button>
        </div>
      </div>

      <div className="grid grid-cols-11 gap-x-6 mt-5 pb-20">
        <div className="intro-y col-span-11 2xl:col-span-12">
          <div className="intro-y box p-5 mt-5">
            <div className="rounded-md p-5">
              <div className="font-medium text-base flex items-center pb-5">
                <span>{taskDetails.no_ticket}</span>
                <span className="ml-2 mr-2">|</span>
                <span className={priorityClass}>{priorityLabel}</span>
                <span className="ml-2 mr-2">|</span>
                <span>{getMainTaskName()}</span>
              </div>
              <div className="mt-5">
                <FormFieldView
                  label="User Pelapor"
                  value={taskDetails.user_pelapor}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="Ruangan"
                  value={taskDetails.nama_ruang}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="No. Perangkat"
                  value={deviceNumber}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="Jenis Tugas"
                  value={getDetailTaskNames()}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="Keterangan"
                  value={taskDetails.deskripsi}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="Keterangan Pekerjaan"
                  value={taskDetails.keterangan}
                  placeholder="Placeholder Name"
                />
                <FormFieldView
                  label="User Validasi"
                  value={taskDetails.ttd_pegawai_nama}
                  placeholder="Placeholder Name"
                />
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Tanda Tangan</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    {renderBase64Image(taskDetails.ttd)}
                  </div>
                </div>
                {penanggungJawab.length > 0 && (
                  <FormFieldView
                    label="Petugas Penanggung Jawab"
                    value={penanggungJawab
                      .map((petugas) => petugas.nama_petugas)
                      .join(", ")}
                    placeholder="Tidak ada petugas penanggung jawab"
                  />
                )}
                <FormFieldView
                  label="Petugas Tambahan"
                  value={bukanPenanggungJawab.length > 0
                    ? bukanPenanggungJawab
                      .map((petugas) => petugas.nama_petugas)
                      .join(", ")
                    : " - "
                  }
                  placeholder="Tidak ada Petugas Tambahan"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6 mt-10 intro-y">
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-primary w-full mr-1 zoom-in"
              onClick={redirectToTaskManagement}
            >
              <Lucide icon="CornerDownLeft" className="w-4 h-4 mr-2" /> Kembali
              ke List Tugas
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
