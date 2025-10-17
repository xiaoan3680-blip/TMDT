import { cookies } from "next/headers";
import { CSRFInput } from "@/lib/csrf";

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  const token = cookies().get("admin")?.value;
  if (token === "ok") {
    return (
      <div className="max-w-md mx-auto">
        <div className="card">
          <h1 className="text-xl font-semibold">Bạn đã đăng nhập</h1>
          <p className="mt-2">Tiếp tục đến <a className="text-blue-600 underline" href="/admin">Dashboard</a> hoặc <a className="text-red-600 underline" href="/admin/logout">Đăng xuất</a>.</p>
        </div>
      </div>
    );
  }
  const err = searchParams?.error === "1";
  const csrfErr = searchParams?.error === "2";
  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-xl font-semibold">Đăng nhập quản trị</h1>
        <p className="muted mt-1">Mật khẩu được cấu hình qua biến môi trường <code>ADMIN_PASSWORD</code>.</p>
        {err && <p className="mt-2 text-sm text-red-600">Sai mật khẩu. Vui lòng thử lại.</p>}
        {csrfErr && <p className="mt-2 text-sm text-red-600">Phiên đăng nhập không hợp lệ (CSRF). Vui lòng tải lại trang.</p>}
        <form action="/admin/login" method="POST" className="mt-4 space-y-3">
          <CSRFInput />
          <div>
            <label className="block text-sm font-medium">Mật khẩu</label>
            <input type="password" name="password" className="mt-1 w-full rounded-md border px-3 py-2" placeholder="••••••••" required />
          </div>
          <button className="btn btn-primary w-full" type="submit">Đăng nhập</button>
        </form>
      </div>
    </div>
  );
}
