import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, User, UserPlus } from "lucide-react";
import { Alert, Button, TextField } from "../components/ui";
import { useState } from "react";
import { api } from "../lib/axios";
import { getErrorMessage } from "../constants/errors";
import { validate } from "../lib/validate";

export default function Register() {
  const navigate = useNavigate();
  // state cho form, loading, lỗi theo từng trường
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)

  // POST /api/auth/register { username, email, password } → điều hướng /login
  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const username = form.get("username");
    const email = form.get("email");
    const password = form.get("password");
    const confirm= form.get("confirm")

    console.log(email,username,password,confirm)

    const errors = validate({email, password, confirm})
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return; // có lỗi thì không gọi API


    setError(null);
    setLoading(true);

    try {
      const { data } = await api.post("/auth/register", {
        username,
        email,
        password,
      });
      console.log(data);
      navigate("/login", { replace: true });
    } catch (error) {
      const code = error.response?.data?.error;
      setError(getErrorMessage(code))
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="auth-head">
        <h1>Tạo tài khoản</h1>
        <p className="muted">
          Miễn phí. Bạn có thể liên kết ví sau khi đăng ký.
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
          label="Họ và tên"
          name="username"
          icon={User}
          placeholder="Nguyễn Văn A"
          autoComplete="name"
          required
          error={fieldErrors.username}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          icon={Mail}
          placeholder="ban@congty.com"
          autoComplete="email"
          required
          error={fieldErrors.email}
        />
        <TextField
          label="Mật khẩu"
          name="password"
          type={showPassword1 ? "text" : "password"}
          icon={LockKeyhole}
          placeholder="Tối thiểu 8 ký tự"
          autoComplete="new-password"
          required
          hint="Dùng mật khẩu riêng cho ChainAware — đừng tái sử dụng mật khẩu ví hay email."
          error={fieldErrors.password}
          addon={
            <button
              type="button"
              className="icon-btn"
              aria-label={showPassword1 ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => setShowPassword1((v) => !v)}
            >
              {showPassword1 ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />
        <TextField
          label="Nhập lại mật khẩu"
          name="confirm"
          type={showPassword2 ? "text" : "password"}
          icon={LockKeyhole}
          placeholder="••••••••"
          autoComplete="new-password"
          required
          error={fieldErrors.confirm}
          addon={
            <button
              type="button"
              className="icon-btn"
              aria-label={showPassword2 ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => setShowPassword2((v) => !v)}
            >
              {showPassword2 ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />
        <Button type="submit" size="lg" block icon={UserPlus} loading={loading}>
          Đăng ký
        </Button>
      </form>

      <p className="auth-switch">
        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
      </p>
    </>
  );
}
