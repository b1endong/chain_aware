

export function validate({ email, password, confirm }) {
  const errors = {};
  if (!email.includes("@")) errors.email = "Email không hợp lệ";
  if (password.length < 8) errors.password = "Mật khẩu tối thiểu 8 ký tự";
  if (confirm !== password) errors.confirm = "Mật khẩu nhập lại không khớp";
  return errors;
}