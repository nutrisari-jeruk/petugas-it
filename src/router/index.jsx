import { useRoutes } from "react-router-dom";
import ProtectedRoute from "../router/protected-route";
import SideMenu from "../layouts/side-menu/Main";
import DashboardOverview1 from "../views/dashboard-overview-1/Main";
import ListTugasHariIni from "../views/list-tugas-hari-ini/Main";
import ListTugasPending from "../views/list-tugas-pending/Main";
import ListTugasSelesai from "../views/list-tugas-selesai/Main";
import DetailTugasTodayLabelOne from "../views/detail-tugas-hari-ini/label-one/Main";
import DetailTugasTodayLabelTwo from "../views/detail-tugas-hari-ini/label-two/Main";
import DetailTugasTodayLabelThree from "../views/detail-tugas-hari-ini/label-three/Main";
import DetailTugasTodayLabelFour from "../views/detail-tugas-hari-ini/label-four/Main";
import DetailTugasTodayLabelFive from "../views/detail-tugas-hari-ini/label-five/Main";
import DetailTugasTodayLabelSix from "../views/detail-tugas-hari-ini/label-six/Main";
import DetailTugasPending from "../views/detail-tugas-pending/Main";
import DetailTugasSelesai from "../views/detail-tugas-selesai/Main";
import ResponTugas from "../views/respon-tugas/Main";
import MulaiPengerjaanTugas from "../views/mulai-pengerjaan-tugas/Main";
import PenyelesaianTugas from "../views/penyelesaian-tugas/Main";
import Login from "../views/login/Main";
import Register from "../views/register/Main";
import ErrorPage from "../views/error-page/Main";
import PenilaianSkp from "../views/penilaian-skp/Main";

function Router() {
  const routes = [
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <SideMenu />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/",
          element: (
            <ProtectedRoute>
              <DashboardOverview1 />
            </ProtectedRoute>
          ),
        },
        {
          path: "list-tugas-hari-ini",
          element: (
            <ProtectedRoute>
              <ListTugasHariIni />
            </ProtectedRoute>
          ),
        },
        {
          path: "list-tugas-pending",
          element: (
            <ProtectedRoute>
              <ListTugasPending />
            </ProtectedRoute>
          ),
        },
        {
          path: "list-tugas-selesai",
          element: (
            <ProtectedRoute>
              <ListTugasSelesai />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-one",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelOne />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-one/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelOne />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-two",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelTwo />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-two/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelTwo />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-three",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelThree />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-three/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelThree />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-four",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelFour />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-four/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelFour />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-five",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelFive />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-five/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelFive />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-six",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelSix />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-hari-ini-label-six/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasTodayLabelSix />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-pending",
          element: (
            <ProtectedRoute>
              <DetailTugasPending />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-pending/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasPending />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-selesai",
          element: (
            <ProtectedRoute>
              <DetailTugasSelesai />
            </ProtectedRoute>
          ),
        },
        {
          path: "detail-tugas-selesai/:id",
          element: (
            <ProtectedRoute>
              <DetailTugasSelesai />
            </ProtectedRoute>
          ),
        },
        {
          path: "respon-tugas",
          element: (
            <ProtectedRoute>
              <ResponTugas />
            </ProtectedRoute>
          ),
        },
        {
          path: "mulai-pengerjaan-tugas",
          element: (
            <ProtectedRoute>
              <MulaiPengerjaanTugas />
            </ProtectedRoute>
          ),
        },
        {
          path: "penyelesaian-tugas",
          element: (
            <ProtectedRoute>
              <PenyelesaianTugas />
            </ProtectedRoute>
          ),
        },
        {
          path: "penilaian-skp",
          element: (
            <ProtectedRoute>
              <PenilaianSkp />
            </ProtectedRoute>
          ),
        },
      ],
    },
    // Membuat agar halaman login ini ketika dikunjungi dan dia sudah login maka akan redirect ke url /
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "*",
      element: <ErrorPage />,
    },
  ];

  return useRoutes(routes);
}

export default Router;
