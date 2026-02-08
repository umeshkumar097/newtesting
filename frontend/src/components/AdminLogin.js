import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid3X3, Lock } from "lucide-react";

const API_URL = process.env.REACT_APP_BACKEND_URL;

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        sessionStorage.setItem("admin_token", data.token);
        navigate("/admin/dashboard");
      } else {
        setError(data.detail || "Invalid password");
      }
    } catch {
      setError("Connection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="admin-login-page"
      className="min-h-screen bg-surface-primary flex items-center justify-center px-6"
    >
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 justify-center mb-10">
          <Grid3X3 className="w-6 h-6 text-brand-accent" strokeWidth={2.5} />
          <span className="font-manrope font-bold text-xl text-brand-primary tracking-tight">
            SiteBoard
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Lock className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <h1 className="font-manrope font-bold text-lg text-surface-dark">
                Admin Access
              </h1>
              <p className="text-sm text-slate-400 font-inter">
                Enter admin password
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="admin-password-input"
              placeholder="Password"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg h-12 px-4 text-slate-900 font-inter focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-colors mb-4"
              required
            />
            {error && (
              <p data-testid="admin-login-error" className="text-red-500 text-sm mb-4 font-inter">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              data-testid="admin-login-btn"
              className="w-full bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:opacity-60"
            >
              {loading ? "Checking..." : "Login"}
            </button>
          </form>
        </div>
        <p className="text-center text-xs text-slate-400 mt-6 font-inter">
          &copy; SiteBoard.in &middot; Admin Panel
        </p>
      </div>
    </div>
  );
}
