import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./router/ProtectedRoute";
import PublicRoute from "./router/PublicRoute";
import LoginPage from "./pages/login-page";
import { Toast } from "./components/ux/toast";
import RegisterPage from "./pages/register-page";
import VerifyAccountPage from "./pages/VerifyAccountPage";
import UpdatePasswordPage from "./pages/UpdatePasswordPage";
import { Layout } from "./components/layout/layout.jsx";
import { Home } from "./pages/home.jsx";
import VehiculeDetailPage from "./pages/VehiculeDetailPage.jsx";
import { Userprofil } from "./components/sections/Userprofil.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import DashboardHome from "./components/sections/dash/DashboardHome.jsx";
import VehiculesManager from "./components/sections/dash/VehiculesManager.jsx";
import AnnonceManager from "./components/sections/dash/AnnonceManager.jsx";
import { VehiculePage } from "./pages/vehiculePage.jsx";
import AnnoncesPage from "./pages/AnnoncesPage.jsx";
import SallesPage from "./pages/SallesPage.jsx";


export default function App() {
  return (
    <>
      <Toast />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-account" element={<VerifyAccountPage />} />
          <Route path="/update-password" element={<UpdatePasswordPage />} />
          <Route path="/userprofil" element={<Userprofil />} />
          <Route path="/salles" element={<SallesPage />} />

          {/* <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/vehicule/:id" element={<VehiculeDetailPage />} />
              <Route path="/vehicules" element={<VehiculePage />} />
              <Route path="/annonces" element={<AnnoncesPage />} />
            </Route>


            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="vehicules" element={<VehiculesManager />} />
              <Route path="annonces" element={<AnnonceManager />} />
            </Route>
          </Route> */}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}