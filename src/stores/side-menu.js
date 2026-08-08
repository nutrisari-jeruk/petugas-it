import { atom } from "recoil";

const sideMenu = atom({
  key: "sideMenu",
  default: {
    menu: [
      {
        icon: "Home",
        pathname: "/",
        title: "Beranda",
      },
      {
        icon: "Archive",
        pathname: "/list-tugas-hari-ini",
        title: "Manajemen Tugas",
      },
      // {
      //   icon: "BarChart",
      //   pathname: "/penilaian-skp",
      //   title: "Penilaian SKP",
      // },
    ],
  },
});

export { sideMenu };
