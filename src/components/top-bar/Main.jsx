import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "@/utils/axiosConfig";
import {
  Lucide,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownContent,
  DropdownItem,
  DropdownHeader,
  DropdownDivider,
} from "@/base-components";
import logoUrl from "@/assets/images/logo.svg";
import { getNama, getNip, getNamaUnit, getJabatan, getLinkFoto } from '@/utils/userData';

function Main(props) {
  const navigate = useNavigate();
  const nama = getNama();
  const nip = getNip();
  const namaUnit = getNamaUnit();
  const jabatan = getJabatan();
  const linkFoto = getLinkFoto();

  const handleLogout = () => {
    localStorage.clear(); // Clear semua data di localStorage
    delete axios.defaults.headers.common["Authorization"];
    navigate("/login");
  };  

  return (
    <>
      {/* BEGIN: Top Bar */}
      <div className="top-bar-boxed h-[70px] z-[51] relative border-b border-white/[0.08] mt-12 md:-mt-5 -mx-3 sm:-mx-8 px-3 sm:px-8 md:pt-0 mb-12">
        <div className="h-full flex items-center">
          {/* BEGIN: Logo */}
          <button className="-intro-x hidden md:flex">
            <img
              alt="Icewall Tailwind HTML Admin Template"
              className="w-6"
              src={logoUrl}
            />
            <span className="text-white text-lg ml-3"> Helpdesk App </span>
          </button>
          {/* END: Logo */}
          {/* BEGIN: Breadcrumb */}
          <nav aria-label="breadcrumb" className="-intro-x h-full mr-auto">
            <ol className="breadcrumb breadcrumb-light">
              <li className="breadcrumb-item">Modul Respon Penugasan</li>
            </ol>
          </nav>
          {/* END: Breadcrumb */}
          {/* BEGIN: Account Menu */}
          <Dropdown className="intro-x w-8 h-8">
            <DropdownToggle
              tag="div"
              role="button"
              className="w-8 h-8 rounded-full overflow-hidden shadow-lg image-fit zoom-in scale-110"
            >
              <img
                alt="Photo"
                src={linkFoto}
              />
            </DropdownToggle>
            <DropdownMenu className="w-56">
              <DropdownContent className="bg-primary/80 before:block before:absolute before:bg-black before:inset-0 before:rounded-md before:z-[-1] text-white text-center">
                <DropdownHeader tag="div" className="!font-normal">
                  <div className="font-medium">{nama}</div>
                  <div className="text-xs text-white/60 mt-0.5 dark:text-slate-500">
                    NIP : {nip}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5 dark:text-slate-500">
                    Jabtaan : {jabatan}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5 dark:text-slate-500">
                    Unit : {namaUnit}
                  </div>
                </DropdownHeader>
                <DropdownDivider className="border-white/[0.08]" />
                <DropdownItem
                  className="hover:bg-white/5"
                  onClick={handleLogout}
                >
                  <Lucide icon="ToggleRight" className="w-4 h-4 mr-2" /> Logout
                </DropdownItem>
              </DropdownContent>
            </DropdownMenu>
          </Dropdown>
          {/* END: Account Menu */}
        </div>
      </div>
      {/* END: Top Bar */}
    </>
  );
}

export default Main;
