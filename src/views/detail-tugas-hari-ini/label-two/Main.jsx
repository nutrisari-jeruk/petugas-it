import { Lucide, Modal, ModalBody } from "@/base-components";
import React, { useEffect, useState } from "react";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { useParams, useNavigate } from "react-router-dom";
import { formatPriority } from "@/utils/priorityFormatter";
import { getDeviceNumber } from "@/utils/separatedDevicesNumber";
import FormFieldView from "@/components/form-field-view/main";

// 1. Impor fungsi pengecekan tgl_respon dari file utilitas
import { checkTglRespon } from "@/utils/checkTglRespon";

function Main() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [deviceNumber, setDeviceNumber] = useState("");
  const [taskDetails, setTaskDetails] = useState(null);
  const [priorityLabel, setPriorityLabel] = useState("");
  const [priorityClass, setPriorityClass] = useState("");
  const [successModal, setSuccessModal] = useState(false);

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        const response = await axiosInstanceSecondary.get(
          `/penugasan/detail/${id}`
        );
        const data = response.data.data[0];

        // Simpan detail penugasan ke state
        setTaskDetails(data);

        // Terjemahkan prioritas
        const { label, className } = formatPriority(data.prioritas);
        setPriorityLabel(label);
        setPriorityClass(className);

        // Ambil nomor perangkat
        const deviceNum = await getDeviceNumber(id);
        setDeviceNumber(deviceNum);

        // 2. Panggil fungsi pengecekan tgl_respon
        checkTglRespon(data, navigate, id);
      } catch (error) {
        console.error("Error fetching task details:", error);
      }
    };

    fetchTaskDetails();
  }, [id, navigate]);

  // Jika data belum ada, tampilkan Loading
  if (!taskDetails) {
    return <div>Loading...</div>;
  }

  // Fungsi untuk menangani klik tombol "Mulai Pengerjaan"
  const handleStartTask = async () => {
    const petugasId = localStorage.getItem("pegawaiId");
    if (!petugasId) {
      console.error("Petugas ID tidak ditemukan.");
      return;
    }

    try {
      const response = await axiosInstanceSecondary.post("/ticket/update", {
        type: 3,
        penugasan_id: id,
        petugas_id: petugasId,
      });

      if (response.data.status === true) {
        setSuccessModal(true);
      } else {
        console.error("Gagal memperbarui tugas.");
      }
    } catch (error) {
      console.error("Error saat mengupdate tugas:", error);
    }
  };

  // Fungsi untuk kembali ke daftar tugas
  const redirectToTaskManagement = () => {
    navigate("/list-tugas-hari-ini");
  };

  // Fungsi nama tugas utama
  const getMainTaskName = () => {
    if (taskDetails.detail_tugas) {
      const mainTask = taskDetails.detail_tugas.find(
        (tugas) => tugas.parent_id === null
      );
      return mainTask ? mainTask.nama : "";
    }
    return "";
  };

  // Fungsi untuk menampilkan seluruh detail tugas
  const getDetailTaskNames = () => {
    if (taskDetails.detail_tugas) {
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

  // Render Petugas
  const { penanggungJawab, bukanPenanggungJawab } =
    getPetugasByResponsibility();

  return (
    <>
      {/* BEGIN: Modal Sukses */}
      <Modal
        show={successModal}
        onHidden={() => {
          setSuccessModal(false);
          navigate(`/detail-tugas-hari-ini-label-three/${id}`);
        }}
      >
        <ModalBody className="p-0">
          <div className="p-5 text-center">
            <Lucide
              icon="CheckCircle"
              className="w-16 h-16 text-success mx-auto mt-3"
            />
            <div className="text-3xl mt-5">Berhasil!</div>
            <div className="text-slate-500 mt-2">
              Status tugas telah diperbarui.
            </div>
          </div>
          <div className="px-5 pb-8 text-center">
            <button
              type="button"
              onClick={() => {
                setSuccessModal(false);
              }}
              className="btn btn-primary w-24"
            >
              Ok
            </button>
          </div>
        </ModalBody>
      </Modal>
      {/* END: Modal Sukses */}

      <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">Mulai Pengerjaan Tugas</h2>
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
                  value={bukanPenanggungJawab
                    .map((petugas) => petugas.nama_petugas)
                    .join(", ")}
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
            </button>
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-success text-white w-full mr-1 zoom-in"
              onClick={handleStartTask}
            >
              <Lucide icon="PlayCircle" className="w-4 h-4 mr-2" /> Mulai
              Pengerjaan
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
