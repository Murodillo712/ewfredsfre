import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
} from "react-router-dom";
import { ProtectedRoute } from "@/routes/ProtectedRoutes";

import Dashboard from "@/pages/dashboard";
import Entrepreneurs from "@/pages/entrepreneurs";
import Search from "@/pages/Search";
import Login from "@/pages/login";
import ClientPage from "@/pages/client-page";
import NotFoundPage from "@/pages/Not-found";
import { isValidUUID } from "@/utils/isValidUUID";
import MainLayout from "@/layout/MainLayout";

/** Root (/) uchun yo‘nalish */
const RootRedirect = () => {
  return <Navigate to="/404" replace />;
};

/** Client uchun yo‘nalish */
const ClientRouteWithValidation = () => {
  const { uuid } = useParams();

  if (!uuid || !isValidUUID(uuid)) {
    return <Navigate to="/404" replace />;
  }

  return <ClientPage />;
};

const LoginRoute = () => {
  const token = localStorage.getItem("access_token");
  return token ? <Navigate to="/dashboard" replace /> : <Login />;
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public login page */}{" "}
        <Route path="/admin" element={<LoginRoute />} />
        <Route path="/:uuid" element={<ClientRouteWithValidation />} />
        <Route path="/" element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="entrepreneurs" element={<Entrepreneurs />} />
            <Route path="search" element={<Search />} />
          </Route>
        </Route>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
