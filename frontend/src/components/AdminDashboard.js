import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid3X3, Users, LogOut, RefreshCw, MapPin, Phone, Building2 } from "lucide-react";

const API_URL = process.env.REACT_APP_BACKEND_URL;

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = sessionStorage.getItem("admin_token");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/leads`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        sessionStorage.removeItem("admin_token");
        navigate("/admin");
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
      setTotal(data.total || 0);
    } catch {
      console.error("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin");
      return;
    }
    fetchLeads();
    // eslint-disable-next-line
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("admin_token");
    navigate("/admin");
  };

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-surface-secondary">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Grid3X3 className="w-5 h-5 text-brand-accent" strokeWidth={2.5} />
            <span className="font-manrope font-bold text-lg text-brand-primary">
              SiteBoard
            </span>
            <span className="text-slate-300 mx-2">|</span>
            <span className="text-sm text-slate-500 font-inter">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              data-testid="refresh-btn"
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              data-testid="logout-btn"
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 font-inter transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Metric Card */}
        <div className="mb-8">
          <div
            data-testid="total-leads-card"
            className="bg-white border border-slate-200 rounded-xl p-6 inline-flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <Users className="w-6 h-6 text-brand-accent" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-inter">Total Leads</p>
              <p data-testid="total-leads-count" className="font-manrope font-bold text-3xl text-surface-dark">
                {total}
              </p>
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-manrope font-bold text-lg text-surface-dark">
              All Leads
            </h2>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-400 font-inter">
              Loading leads...
            </div>
          ) : leads.length === 0 ? (
            <div data-testid="no-leads" className="p-12 text-center text-slate-400 font-inter">
              No leads yet. Share the landing page to start collecting.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table data-testid="leads-table" className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      #
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      Name
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      Company
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      City
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      WhatsApp
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider font-inter">
                      Submitted
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, idx) => (
                    <tr
                      key={idx}
                      data-testid={`lead-row-${idx}`}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-slate-400 font-mono">
                        {idx + 1}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-slate-900 font-inter">
                          {lead.name}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600 font-inter">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          {lead.company_name || "—"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600 font-inter">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {lead.city || "—"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600 font-mono">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          {lead.whatsapp_number}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-inter">
                        {formatDate(lead.submitted_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
