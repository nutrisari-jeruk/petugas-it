import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DarkModeSwitcher from "@/components/dark-mode-switcher/Main";
import dom from "@left4code/tw-starter/dist/js/dom";
import logoUrl from "@/assets/images/logo.svg";
import illustrationUrl from "@/assets/images/illustration.svg";
import axiosInstancePrimary from "@/utils/axiosConfig";

function Main() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    dom("body").removeClass("main").removeClass("error-page").addClass("login");

    // Tambahkan pengecekan token di sini
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/"); // Redirect ke homepage jika token ditemukan
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Username dan Password harus diisi.");
      return;
    }

    try {
      const response = await axiosInstancePrimary.post(
        "/rest_dashboard/login/simrs",
        {
          username,
          password,
          browser: "Chrome",
        }
      );

      if (response.status === 200) {
        const hasSoftwareId26 = response.data.menu.data.some(
          (software) => software.id_software === 26
        );

        if (!hasSoftwareId26) {
          setError("Anda tidak memiliki akses ke aplikasi ini.");
          return;
        }

        const userData = response.data.data;
        localStorage.setItem("token", userData.TOKEN);
        localStorage.setItem("pegawaiId", userData.PEGAWAI_ID);
        localStorage.setItem("nip", userData.NIP);
        localStorage.setItem("nama", userData.NAMA);
        localStorage.setItem("hp", userData.HP);
        localStorage.setItem("namaUnit", userData.NAMAUNIT);
        localStorage.setItem("jabatan", userData.JABATAN);
        localStorage.setItem("linkFoto", userData.LINK);

        navigate("/"); // Redirect ke homepage setelah login berhasil
      } else {
        setError("Login gagal. Periksa kredensial Anda.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login gagal. Periksa kredensial Anda."
      );
    }
  };

  return (
    <>
      <div>
        <DarkModeSwitcher />
        <div className="container sm:px-10">
          <div className="block xl:grid grid-cols-2 gap-4">
            {/* BEGIN: Login Info */}
            <div className="hidden xl:flex flex-col min-h-screen">
              <a href="" className="-intro-x flex items-center pt-5">
                <img alt="RSUD React Tailwind " className="w-6" src={logoUrl} />
                <span className="text-white text-lg ml-3"> Helpdesk App </span>
              </a>
              <div className="my-auto">
                <img
                  alt="RSUD React Tailwind "
                  className="-intro-x w-1/2 -mt-16"
                  src={illustrationUrl}
                />
                <div className="-intro-x text-white font-medium text-4xl leading-tight mt-10">
                  Modul Respon Penugasan <br />
                  Helpdesk IT
                </div>
              </div>
            </div>
            {/* END: Login Info */}
            {/* BEGIN: Login Form */}
            <div className="h-screen xl:h-auto flex py-5 xl:py-0 my-10 xl:my-0">
              <div className="my-auto mx-auto xl:ml-20 bg-white dark:bg-darkmode-600 xl:bg-transparent px-5 sm:px-8 py-8 xl:p-0 rounded-md shadow-md xl:shadow-none w-full sm:w-3/4 lg:w-2/4 xl:w-auto">
                <h2 className="intro-x font-bold text-2xl xl:text-3xl text-center xl:text-left">
                  Login
                </h2>
                <div className="intro-x mt-2 text-slate-400 xl:hidden text-center">
                  Modul Respon Penugasan Helpdesk IT
                </div>
                <div className="intro-x mt-8">
                  <input
                    type="text"
                    className="intro-x login__input form-control py-3 px-4 block"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)} // Menangani perubahan pada input username
                  />
                  <input
                    type="password"
                    className="intro-x login__input form-control py-3 px-4 block mt-4"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)} // Menangani perubahan pada input password
                  />
                </div>
                {error && (
                  <div className="intro-x text-red-500 mt-2">{error}</div>
                )}
                {/* Tampilkan pesan error */}
                <div className="intro-x mt-5 xl:mt-8 text-center xl:text-left">
                  <button
                    className="btn btn-primary py-3 px-4 w-full xl:w-32 xl:mr-3 align-top"
                    onClick={handleLogin} // Pasang fungsi login ke button
                  >
                    Login
                  </button>
                </div>
                <div className="intro-x mt-10 xl:mt-24 text-slate-600 dark:text-slate-500 text-center xl:text-left">
                  Dikembangkan oleh <strong>IT RSUD Sidoarjo.</strong>
                </div>
              </div>
            </div>
            {/* END: Login Form */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
