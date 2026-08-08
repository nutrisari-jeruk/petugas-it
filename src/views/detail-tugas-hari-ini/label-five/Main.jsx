import { Lucide, Modal, ModalBody, ModalFooter } from "@/base-components";
import React, { useEffect, useState, useRef } from "react";
import Select from "react-select";
import axios from "axios";
import AsyncSelect from "react-select/async";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { useParams, useNavigate } from "react-router-dom";
import { formatPriority } from "@/utils/priorityFormatter";
import { getDeviceNumber } from "@/utils/separatedDevicesNumber";
import reporterOptions from "@/utils/fetchReporter";
import FormFieldView from "@/components/form-field-view/main";
import SignatureCanvas from "react-signature-canvas";

// 1) Impor fungsi pengecekan tgl_respon
import { checkTglRespon } from "@/utils/checkTglRespon";

// Ganti import dari skp-options.js dengan import dari fetchSkpOptions.jsx
import fetchSkpOptions from "@/utils/fetchSkpOptions";

function Main() {
  const navigate = useNavigate();
  const { id } = useParams(); // Dapatkan ID tiket dari URL
  const [deviceNumber, setDeviceNumber] = useState("");
  const [taskDetails, setTaskDetails] = useState(null);
  const [priorityLabel, setPriorityLabel] = useState("");
  const [priorityClass, setPriorityClass] = useState("");
  const [successPendingModal, setSuccessPendingModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [selectedReporterOption, setSelectedReporterOption] = useState(null);
  const signatureCanvasRef = useRef(null);
  const [url, setUrl] = useState();
  const [signatureURL, setSignatureURL] = useState("");
  const [validationError, setValidationError] = useState("");
  const [showPendingOptions, setShowPendingOptions] = useState(false);

  // Post State
  const [berkas, setBerkas] = useState([]);
  const [keteranganPetugas, setKeteranganPetugas] = useState("");
  const [ttdBase64, setTtdBase64] = useState("");
  // New state for SKP indicator value dropdown
  const [selectedSKPOption, setSelectedSKPOption] = useState(null);
  // New state for SKP options
  const [skpOptions, setSkpOptions] = useState([]);

  const getSignatureBase64 = () => {
    return signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png");
  };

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

        // 2) Panggil fungsi checkTglRespon untuk pengecekan
        checkTglRespon(data, navigate, id);
      } catch (error) {
        console.error("Error fetching task details:", error);
      }
    };

    // Fetch SKP options - Gunakan fungsi fetchSkpOptions dari utils
    const getSkpOptions = async () => {
      const options = await fetchSkpOptions();
      setSkpOptions(options);
    };

    fetchTaskDetails();
    getSkpOptions();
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

  if (!taskDetails) {
    return <div>Loading...</div>;
  }

  // ====================================================
  // Fungsi Tugas Pending (Contoh: type 7, 8, 9)
  // ====================================================
  const handlePendingTask = async (pendingType) => {
    let pendingLabel = "";
    switch (pendingType) {
      case 7:
        pendingLabel = "Pending (Pengerjaan IT)";
        break;
      case 8:                                                                                                                                                      
        pendingLabel = "Pending (Pengerjaan Vendor)";
        break;
      case 9:
        pendingLabel = "Pending (Permintaan Sparepart)";
        break;
      default:
        pendingLabel = "Pending";
    }

    const isConfirmed = window.confirm(
      `Apakah anda yakin akan mengubah status ke ${pendingLabel}?`
    );
    if (!isConfirmed) return;

    const petugasId = localStorage.getItem("pegawaiId");
    if (!petugasId) {
      console.error("Petugas ID tidak ditemukan.");
      return;
    }

    let formData = new FormData();
    formData.append("type", pendingType);
    formData.append("penugasan_id", id);
    formData.append("petugas_id", petugasId);
    // Menangani reporter, keteranganPetugas, dll.
    formData.append("keteranganPetugas", keteranganPetugas);

    try {
      const response = await axiosInstanceSecondary.post(
        "/ticket/update",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.status === true) {
        setSuccessPendingModal(true);
      } else {
        console.error("Gagal memperbarui tugas.");
      }
    } catch (error) {
      console.error("Error saat memperbarui tugas:", error);
    }
  };
  // End of Fungsi Tugas Pending

  // ====================================================
  // Fungsi Tugas Selesai
  // ====================================================
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setBerkas(e.target.files[0]);
    }
  };

  const clearSignature = () => {
    if (signatureCanvasRef.current) {
      signatureCanvasRef.current.clear();
    }
  };

  const saveSignature = () => {
    if (signatureCanvasRef.current) {
      const dataURL = signatureCanvasRef.current
        .getTrimmedCanvas()
        .toDataURL("image/png");
      setUrl(dataURL);
    }
  };

  const handleCompleteTask = async () => {
    // Reset validation error
    setValidationError("");

    // Validasi: Pastikan User Validasi dan Tanda Tangan diisi
    if (!selectedReporterOption || signatureCanvasRef.current.isEmpty()) {
      setValidationError("* User Validasi dan Tanda Tangan harus diisi.");
      return;
    }

    const petugasId = localStorage.getItem("pegawaiId");
    let signatureBase64 = getSignatureBase64();

    if (!petugasId) {
      console.error("Petugas ID tidak ditemukan.");
      return;
    }

    // Memotong bagian 'data:image/png;base64,' dari string signature
    if (signatureBase64.startsWith("data:image/png;base64,")) {
      signatureBase64 = signatureBase64.replace("data:image/png;base64,", "");
    }

    let formData = new FormData();
    formData.append("type", 4);
    formData.append("penugasan_id", id);
    formData.append("petugas_id", petugasId);

    // Tambahkan nilai SKP jika ada
    if (selectedSKPOption) {
      formData.append("indikator_skp", selectedSKPOption.value);
      formData.append("indikator_skp_label", selectedSKPOption.label);
      formData.append("parent_indikator_skp", selectedSKPOption.parent_id);
    }

    if (berkas && berkas.length > 0) {
      for (let i = 0; i < berkas.length; i++) {
        formData.append(`berkas[${i}]`, berkas[i]);
      }
    }

    if (selectedReporterOption) {
      formData.append("ttd_pegawai", selectedReporterOption.value);
      formData.append("ttd_pegawai_nama", selectedReporterOption.label);
    }

    formData.append("keteranganPetugas", keteranganPetugas);
    formData.append("ttd", signatureBase64);

    try {
      const response = await axiosInstanceSecondary.post(
        "/ticket/update",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.data.status === true) {
        setSuccessModal(true);
      } else {
        console.error("Gagal memperbarui tugas.");
      }
    } catch (error) {
      console.error("Error saat memperbarui tugas:", error);
    }
  };
  // End of Fungsi Tugas Selesai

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

  const redirectToTaskManagement = () => {
    navigate("/list-tugas-pending");
  };

  const togglePendingOptions = () => {
    setShowPendingOptions(!showPendingOptions);
  };

  const { penanggungJawab, bukanPenanggungJawab } =
    getPetugasByResponsibility();

  const statusLabelMap = {
    5: "Pending",
    7: "Pending (Pengerjaan IT)",
    8: "Pending (Pengerjaan Vendor)",
    9: "Pending (Permintaan Sparepart)",
  };

  return (
    <>
      {/* Pending Modal */}
      <Modal
        show={successPendingModal}
        onHidden={() => {
          setSuccessPendingModal(false);
          navigate(`/detail-tugas-pending/${id}`);
          window.location.reload();
        }}
      >
        <ModalBody className="p-0">
          <div className="p-5 text-center">
            <Lucide
              icon="Pause"
              className="w-16 h-16 text-warning mx-auto mt-3"
            />
            <div className="text-3xl mt-5">Pending!</div>
            <div className="text-slate-500 mt-2">
              Status tugas telah diperbarui.
            </div>
          </div>
          <div className="px-5 pb-8 text-center">
            <button
              type="button"
              onClick={() => {
                setSuccessPendingModal(false);
              }}
              className="btn btn-primary w-24"
            >
              Ok
            </button>
          </div>
        </ModalBody>
      </Modal>
      {/* End of Pending Modal */}

      {/* Succeed Modal */}
      <Modal
        show={successModal}
        onHidden={() => {
          setSuccessModal(false);
          navigate(`/detail-tugas-selesai/${id}`);
        }}
      >
        <ModalBody className="p-0">
          <div className="p-5 text-center">
            <Lucide
              icon="CheckCircle"
              className="w-16 h-16 text-success mx-auto mt-3"
            />
            <div className="text-3xl mt-5">Selesai!</div>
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
      {/* End of Succeed Modal */}

      <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">
          Detail Tugas{" "}
          {statusLabelMap[taskDetails.status_tugas] || "Status tidak dikenal"}
        </h2>{" "}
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
                  {/* Menampilkan indikator SKP berdasarkan jenis tugas */}
                  <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                    <div className="form-label xl:w-64">
                      <div className="text-left">
                        <div className="flex items-center">
                          <div className="font-medium">Indikator Nilai SKP</div>
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex-1">
                      <Select
                        options={skpOptions.filter(option => {
                          // Filter berdasarkan jenis tugas
                          const mainTaskName = getMainTaskName();
                          if (mainTaskName === "Hardware") return option.parent_id === 1;
                          if (mainTaskName === "Jaringan") return option.parent_id === 2;
                          if (mainTaskName === "Software") return option.parent_id === 3;
                          return false; // Jika tidak ada yang cocok
                        })}
                        value={selectedSKPOption}
                        onChange={(option) => setSelectedSKPOption(option)}
                        placeholder="Pilih Indikator Nilai SKP"
                        isClearable
                        className="react-select-container"
                        classNamePrefix="react-select"
                      />
                    </div>
                  </div>
                  <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Keterangan Pekerjaan</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <textarea
                      id="keterangan-petugas"
                      className="form-control"
                      placeholder="Keterangan Petugas"
                      onChange={(e) => setKeteranganPetugas(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">User Validasi</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <AsyncSelect
                      cacheOptions
                      loadOptions={reporterOptions}
                      defaultOptions
                      onChange={(option) => setSelectedReporterOption(option)}
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Tanda Tangan User</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <SignatureCanvas
                      ref={signatureCanvasRef}
                      penColor="black"
                      canvasProps={{
                        className: "w-full flex-1 rounded",
                        style: {
                          border: "0.5px solid #6b7280",
                          height: "150px",
                        },
                      }}
                    />
                    <button
                      onClick={clearSignature}
                      className="btn btn-secondary mt-2"
                    >
                      Reset Tanda Tangan
                    </button>
                  </div>
                </div>
                {validationError && (
                  <p className="mt-5 text-red-500">{validationError}</p>
                )}
              </div>
            </div>
          </div>

          {/* Tombol Aksi di Bawah */}
          <div className="grid grid-cols-12 gap-6 mt-10 intro-y">
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-primary w-full mr-1 zoom-in"
              onClick={redirectToTaskManagement}
            >
              <Lucide icon="CornerDownLeft" className="w-4 h-4 mr-2" /> Kembali
            </button>
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-warning text-white w-full mr-1 zoom-in"
              onClick={() => handlePendingTask(8)}
            >
              <Lucide icon="PauseCircle" className="w-4 h-4 mr-2" /> Pending
              (Pengerjaan Vendor)
            </button>
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-warning text-white w-full mr-1 zoom-in"
              onClick={() => handlePendingTask(9)}
            >
              <Lucide icon="PauseCircle" className="w-4 h-4 mr-2" /> Pending
              (Permintaan Sparepart)
            </button>
            <button
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-success text-white w-full mr-1 zoom-in"
              onClick={handleCompleteTask}
            >
              <Lucide icon="Navigation" className="w-4 h-4 mr-2" /> Selesai &
              Simpan TTD
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
