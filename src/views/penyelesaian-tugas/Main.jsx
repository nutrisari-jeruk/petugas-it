import {
  Lucide,
} from "@/base-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Main() {
  const navigate = useNavigate();

  const redirectToTaskManagement = () => {
    navigate("/list-tugas-hari-ini");
  };

  return (
    <>
      <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
        <h2 className="text-lg font-medium mr-auto">Penyelesaian Tugas</h2>
        <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
          <button className="btn btn-primary shadow-md" onClick={redirectToTaskManagement}>
            <Lucide icon="CornerDownLeft" className="w-4 h-4 mr-2" /> Kembali
          </button>
        </div>
      </div>
      <div className="grid grid-cols-11 gap-x-6 mt-5 pb-20">
        <div className="intro-y col-span-11 2xl:col-span-12">
          <div className="intro-y box p-5 mt-5">
            <div className="rounded-md p-5">
              <div className="font-medium text-base flex items-center pb-5">
                <span>#No. Tugas</span>
                <span className="ml-2 mr-2">|</span>
                <span className="text-danger">#Prioritas</span>
                <span className="ml-2 mr-2">|</span>
                <span>#Jenis Tugas</span>
              </div>
              <div className="mt-5">
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">User Pelapor</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                      value="Value Fixed"
                      disabled
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Ruangan</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                      value="Value Fixed"
                      disabled
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">No. Perangkat</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                      value="Value Fixed"
                      disabled
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Jenis Tugas</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                      value="Value Fixed"
                      disabled
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Keterangan</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                      value="Value Fixed"
                      disabled
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Foto</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">User Validasi</div>
                        <div className="ml-2 px-2 py-0.5 bg-slate-200 text-slate-600 dark:bg-darkmode-300 dark:text-slate-400 text-xs rounded-md">
                          Dapat Diubah
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Tanda Tangan</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                    />
                  </div>
                </div>
                <div className="form-inline items-start flex-col xl:flex-row mt-5 pt-5 first:mt-0 first:pt-0">
                  <div className="form-label xl:w-64">
                    <div className="text-left">
                      <div className="flex items-center">
                        <div className="font-medium">Sparepart</div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full flex-1">
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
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
                    <input
                      id="field-name"
                      type="text"
                      className="form-control"
                      placeholder="Placeholder Name"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6 mt-10 intro-y">
          <button className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-12 intro-y btn btn-rounded-primary w-full mr-1 zoom-in" onClick={redirectToTaskManagement}>
              <Lucide icon="CornerDownLeft" className="w-4 h-4 mr-2" /> Kembali
            </button>
            <button className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-6 intro-y btn btn-rounded-warning text-white w-full mr-1 zoom-in">
              <Lucide icon="PauseCircle" className="w-4 h-4 mr-2" /> Pending
            </button>
            <button className="col-span-12 sm:col-span-6 md:col-span-12 xl:col-span-6 intro-y btn btn-rounded-success text-white w-full mr-1 zoom-in">
              <Lucide icon="Navigation" className="w-4 h-4 mr-2" /> Selesai
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
