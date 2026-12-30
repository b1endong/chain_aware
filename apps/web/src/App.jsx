import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import AuthLayout from "./components/layout/AuthLayout";
import AppLayout from "./components/layout/AppLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ModuleDetail from "./pages/ModuleDetail";
import DocReader from "./pages/DocReader";
import Quiz from "./pages/Quiz";
import QuizResult from "./pages/QuizResult";
import Claim from "./pages/Claim";
import Certificate from "./pages/Certificate";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Verify from "./pages/Verify";
import NotFound from "./pages/NotFound";

// AppLayout chặn người chưa đăng nhập; trang Admin tự kiểm tra role. /verify là trang công khai.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Landing />} />
          <Route path="verify" element={<Verify />} />
          <Route path="verify/:query" element={<Verify />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="modules" element={<Navigate to="/dashboard" replace />} />
          <Route path="modules/:moduleId" element={<ModuleDetail />} />
          <Route path="modules/:moduleId/quiz" element={<Quiz />} />
          <Route path="modules/:moduleId/result" element={<QuizResult />} />
          <Route path="modules/:moduleId/claim" element={<Claim />} />
          <Route path="docs/:slug" element={<DocReader />} />
          <Route path="certificate" element={<Certificate />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
