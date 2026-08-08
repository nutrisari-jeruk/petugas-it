import { Lucide, Modal, ModalBody, ModalFooter } from "@/base-components";
import React, { useEffect, useState, useRef } from "react";
import Select from "react-select";
import AsyncSelect from "react-select/async";
import { axiosInstanceSecondary } from "@/utils/axiosConfig";
import { useParams, useNavigate } from "react-router-dom";
import { formatPriority } from "@/utils/priorityFormatter";
import { getDeviceNumber } from "@/utils/separatedDevicesNumber";
import reporterOptions from "@/utils/fetchReporter";
import FormFieldView from "@/components/form-field-view/main";
import SignatureCanvas from "react-signature-canvas";

// Ganti import dari skp-options.js dengan import dari fetchSkpOptions.jsx
import fetchSkpOptions from "@/utils/fetchSkpOptions";

// Impor fungsi pengecekan tgl_respon
import { checkTglRespon } from "@/utils/checkTglRespon";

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
  const [uploadedFiles, setUploadedFiles] = useState([]); // State baru untuk menyimpan file yang sudah diupload
  const [keteranganPetugas, setKeteranganPetugas] = useState("");
  const [ttdBase64, setTtdBase64] = useState("");
  // New state for SKP indicator value dropdown
  const [selectedSKPOption, setSelectedSKPOption] = useState(null);
  // New state for SKP options
  const [skpOptions, setSkpOptions] = useState([]);
  // Tambahkan state loading untuk SKP options
  const [loadingSkpOptions, setLoadingSkpOptions] = useState(true);

  const getSignatureBase64 = () => {
    return signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png");
  };

  // Move fetchUploadedFiles outside useEffect so it can be called from other functions
  const fetchUploadedFiles = async () => {
    try {
      const response = await axiosInstanceSecondary.get(
        `/penugasan/files/status?penugasan_id=${id}`
      );
      
      if (response.data.status && response.data.has_files) {
        setUploadedFiles(response.data.files);
      } else {
        setUploadedFiles([]);
      }
    } catch (error) {
      console.error("Error fetching uploaded files:", error);
      setUploadedFiles([]);
    }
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

        // Panggil fungsi checkTglRespon untuk pengecekan
        checkTglRespon(data, navigate, id);
        
        // Fetch uploaded files
        await fetchUploadedFiles();
      } catch (error) {
        console.error("Error fetching task details:", error);
      }
    };

    // Fetch SKP options - Gunakan fungsi fetchSkpOptions dari utils
    const getSkpOptions = async () => {
      setLoadingSkpOptions(true); // Set loading state ke true sebelum fetch
      try {
        const options = await fetchSkpOptions();
        setSkpOptions(options);
      } catch (error) {
        console.error("Error fetching SKP options:", error);
      } finally {
        setLoadingSkpOptions(false); // Set loading state ke false setelah fetch selesai
      }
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

  // Fungsi untuk menangani upload file
  const handleUpload = async () => {
    if (!berkas) {
      alert("Silakan pilih file terlebih dahulu");
      return;
    }
  
    try {
      const petugasId = localStorage.getItem("pegawaiId");
      if (!petugasId) {
        alert("ID Petugas tidak ditemukan. Silakan login kembali.");
        return;
      }
  
      // Buat FormData untuk mengirim file
      const formData = new FormData();
      formData.append("penugasan_id", id); // ID penugasan dari parameter URL
      formData.append("files[]", berkas); // Menambahkan file ke FormData dengan format array
  
      // Kirim file ke endpoint
      const response = await axiosInstanceSecondary.post(
        "/respon-petugas/upload-penyelesaian-files",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      if (response.data.status) {
        // Refresh the uploaded files list from the server
        await fetchUploadedFiles();
        alert(`File ${berkas.name} berhasil diupload`);
      } else {
        alert(`Gagal mengupload file: ${response.data.message}`);
      }
    } catch (error) {
      console.error("Error saat mengupload file:", error);
      alert(`Gagal mengupload file: ${error.message}`);
    }
  };
  // Fungsi untuk menangani download file
  const handleDownload = (fileUrl, fileName) => {
    // Generate download URL using axiosInstanceSecondary baseURL
    const downloadUrl = `${axiosInstanceSecondary.defaults.baseURL}/penugasan/files/download?penugasan_id=${id}`;
    
    // Buat elemen anchor untuk download
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", fileName);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Fungsi untuk menghapus file
  const handleDeleteFile = async (fileId) => {
    // Konfirmasi penghapusan
    const isConfirmed = window.confirm("Apakah Anda yakin ingin menghapus file ini?");
    if (!isConfirmed) return;
    
    try {
      const response = await axiosInstanceSecondary.delete(
        `/penugasan/files/delete`,
        {
          data: { file_id: fileId }
        }
      );
      
      if (response.data.status) {
        // Refresh daftar file setelah penghapusan
        await fetchUploadedFiles();
        alert("File berhasil dihapus");
      } else {
        alert(`Gagal menghapus file: ${response.data.message || 'Terjadi kesalahan'}`);
      }
    } catch (error) {
      console.error("Error saat menghapus file:", error);
      alert(`Gagal menghapus file: ${error.message}`);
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
    // Add selected SKP option to form data
    if (selectedSKPOption) {
      formData.append("indikator_skp", selectedSKPOption.value);
      formData.append("indikator_skp_label", selectedSKPOption.label);
      formData.append("parent_indikator_skp", selectedSKPOption.parent_id);
    }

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
    navigate("/list-tugas-hari-ini");
  };

  const togglePendingOptions = () => {
    setShowPendingOptions(!showPendingOptions);
  };

  const { penanggungJawab, bukanPenanggungJawab } =
    getPetugasByResponsibility();

  return (
    <>
      {/* Pending Modal */}
      <Modal
        show={successPendingModal}
        onHidden={() => {
          setSuccessPendingModal(false);
          navigate(`/detail-tugas-hari-ini-label-five/${id}`);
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
          navigate(`/detail-tugas-hari-ini-label-four/${id}`);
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
        <h2 className="text-lg font-medium mr-auto">Penyelesaian Tugas</h2>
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
                    {loadingSkpOptions ? (
                      <div className="text-slate-500">Loading...</div>
                    ) : (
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
                    )}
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
                        <div className="font-medium">Upload File/Foto</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      type="file"
                      className="form-control p-2"
                      onChange={handleFileChange}
                      accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                    />
                    <div className="flex space-x-2 mt-2">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleUpload}
                      >
                        <Lucide icon="Upload" className="w-4 h-4 mr-2" /> Upload
                      </button>
                      
                      {uploadedFiles.length > 0 ? (
                        <button
                          type="button"
                          className="btn btn-success text-white"
                          onClick={() => handleDownload(uploadedFiles[uploadedFiles.length - 1].file, uploadedFiles[uploadedFiles.length - 1].file.split('/').pop())}
                        >
                          <Lucide icon="Download" className="w-4 h-4 mr-2" /> Download Semua File
                        </button>
                      ) : (
                        <div className="flex items-center text-slate-500 text-sm ml-2 mt-2">
                          <Lucide icon="Info" className="w-4 h-4 mr-1" /> Belum ada file diupload
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-2">Format yang didukung: JPG, PNG, PDF, DOC, DOCX, XLS, XLSX</div>
                    
                    {/* Tampilkan file yang sudah diupload */}
                    {uploadedFiles.length > 0 && (
                      <div className="mt-3">
                        <div className="font-medium text-sm mb-2">File yang sudah diupload:</div>
                        <div className="flex flex-col space-y-2 w-full">
                          {uploadedFiles.map((file, index) => (
                            <div 
                              key={index} 
                              className="flex items-center justify-between p-2 bg-slate-100 rounded hover:bg-slate-200 transition-colors w-full"
                            >
                              <div className="flex items-center overflow-hidden flex-grow">
                                <Lucide icon="File" className="w-4 h-4 mr-2 text-primary flex-shrink-0" />
                                <span className="text-sm truncate">{file.file.split('/').pop()}</span>
                              </div>
                              <div className="flex items-center ml-4">
                                <button 
                                  onClick={() => window.open(`${axiosInstanceSecondary.defaults.baseURL}/penugasan/files/download-by-id?files_id=${file.id}`, '_blank')}
                                  className="ml-2 p-1 text-primary hover:bg-primary hover:text-white rounded transition-colors"
                                  title="Download file"
                                >
                                  <Lucide icon="Download" className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleDeleteFile(file.id)}
                                  className="ml-2 p-1 text-danger hover:bg-danger hover:text-white rounded transition-colors"
                                  title="Hapus file"
                                >
                                  <Lucide icon="Trash2" className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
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
            <butn
              className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-warning text-white w-full mr-1 zoom-in"
              onClick={() => handlePendingTask(7)}
            >
              <Lucide icon="PauseCircle" className="w-4 h-4 mr-2" /> Pending
              (Pengerjaan IT)
            </butn>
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
