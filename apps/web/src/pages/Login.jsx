import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, LogIn, Mail } from "lucide-react";
import { Alert, Button, TextField } from "../components/ui";
import { api } from "../lib/axios";
import { getErrorMessage } from "../constants/errors";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate()

  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const loading = false;

  // POST /api/auth/login { email, password } → cookie session → điều hướng /dashboard
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await api.post(`/auth/login`, { email, password });
      console.log(data);
      navigate("/dashboard", {replace:true})
    } catch (error) {
      const code = error.response?.data?.error;
      setError(getErrorMessage(code));
    }
  }

  return (
    <>
      <div className="auth-head">
        <h1>Đăng nhập</h1>
        <p className="muted">
          Chào mừng trở lại! Tiếp tục hành trình bảo mật Web3 của bạn.
        </p>
      </div>

      {error && (
        <Alert tone="danger" className="auth-alert">
          {error}
        </Alert>
      )}

      <form
        className="stack"
        style={{ "--gap": "18px" }}
        onSubmit={handleSubmit}
        noValidate
      >
        <TextField
          label="Email"
          name="email"
          type="email"
          icon={Mail}
          placeholder="ban@congty.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Mật khẩu"
          name="password"
          type={showPassword ? "text" : "password"}
          icon={LockKeyhole}
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          addon={
            <button
              type="button"
              className="icon-btn"
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />
        <Button
          type="submit"
          size="lg"
          block
          icon={LogIn}
          loading={loading}
        >
          Đăng nhập
        </Button>
      </form>

      <p className="auth-switch">
        Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
      </p>
    </>
  );
}
