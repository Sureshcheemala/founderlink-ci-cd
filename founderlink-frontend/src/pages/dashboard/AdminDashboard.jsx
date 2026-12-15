import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers } from "../../services/userService";
import { getStartups, approveStartup, rejectStartup } from "../../services/startupService";
import { FiUsers, FiBriefcase, FiCheck, FiX, FiActivity, FiShield } from "react-icons/fi";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("startups");
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, startupsRes] = await Promise.all([
        getAllUsers(),
        getStartups({ size: 100 })
      ]);
      setUsers(usersRes.data);
      if (!Array.isArray(startupsRes.data?.content)) throw new Error("Invalid startup page response");
      setStartups(startupsRes.data.content);
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchData, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleApprove = async (id) => {
    if (!window.confirm("Are you sure you want to approve this startup?")) return;
    try {
      await approveStartup(id);
      fetchData();
    } catch {
      alert("Failed to approve startup");
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Are you sure you want to reject this startup? This action is permanent.")) return;
    try {
      await rejectStartup(id);
      fetchData();
    } catch {
      alert("Failed to reject startup");
    }
  };

  if (loading) return (
    <div className="flex justify-center py-20">
      <div className="w-8 h-8 border-4 border-slate-300/50 dark:border-emerald-500/20 border-t-slate-700 dark:border-t-emerald-500 rounded-full animate-spin" />
    </div>
  );

  const stats = {
    totalUsers: users.length,
    founders: users.filter(u => u.role?.replace(/^ROLE_/, "") === "FOUNDER").length,
    investors: users.filter(u => u.role?.replace(/^ROLE_/, "") === "INVESTOR").length,
    cofounders: users.filter(u => u.role?.replace(/^ROLE_/, "") === "COFOUNDER").length,
    totalStartups: startups.length,
    pendingStartups: startups.filter(s => s.status === "PENDING").length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-600 dark:bg-emerald-500 rounded-xl text-white shadow-lg shadow-blue-500/20 dark:shadow-emerald-500/20">
          <FiShield className="text-2xl" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Admin Control Center</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Platform-wide overview and management</p>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="card group hover:border-blue-500 dark:hover:border-emerald-500 transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-100 dark:bg-emerald-500/10 rounded-lg text-slate-600 dark:text-emerald-500">
              <FiUsers className="text-xl" />
            </div>
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Users</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.totalUsers}</p>
          <div className="flex gap-2 text-[10px] font-bold uppercase tracking-tighter">
            <span className="text-blue-600">{stats.founders} F</span>
            <span className="text-emerald-500">{stats.investors} I</span>
            <span className="text-purple-500">{stats.cofounders} C</span>
          </div>
        </div>

        <div className="card group hover:border-blue-500 dark:hover:border-emerald-500 transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-100 dark:bg-emerald-500/10 rounded-lg text-slate-600 dark:text-emerald-500">
              <FiBriefcase className="text-xl" />
            </div>
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Startups</span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.totalStartups}</p>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stats.pendingStartups} Pending Approval</p>
        </div>

        <div className="card md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <FiActivity className="text-slate-400" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Directory Summary</h3>
          </div>
          <div className="flex gap-8">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase mb-1">Founders</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-black text-slate-900 dark:text-white">{stats.founders}</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase mb-1">Investors</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-black text-slate-900 dark:text-white">{stats.investors}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="flex border-b border-slate-200 dark:border-white/10 mb-8 bg-white dark:bg-[#0B0F0E] rounded-t-xl px-4">
        {["startups", "users"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all border-b-2 ${
              activeTab === tab
                ? "border-blue-600 dark:border-emerald-500 text-blue-600 dark:text-emerald-500"
                : "border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      {activeTab === "startups" && (
        <div className="space-y-4">
          {startups.length === 0 ? (
            <div className="card py-20 text-center">
              <p className="text-slate-500 font-medium">No startups found in the ecosystem.</p>
            </div>
          ) : (
            startups.map((s) => (
              <div key={s.id} className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-slate-300 dark:hover:border-white/20 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-xl font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 group-hover:scale-105 transition-transform">
                    {s.logoUrl ? <img src={s.logoUrl} alt="logo" className="w-full h-full object-contain rounded-xl" /> : s.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{s.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        s.status === "APPROVED" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-500" :
                        s.status === "PENDING" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-500" :
                        "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-500"
                      }`}>
                        {s.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{s.industry} • {s.stage}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-tight">Founder: {s.founderEmail}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  {s.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => handleApprove(s.id)}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-lg shadow-emerald-600/10"
                      >
                        <FiCheck /> Approve
                      </button>
                      <button
                        onClick={() => handleReject(s.id)}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-lg shadow-red-600/10"
                      >
                        <FiX /> Reject
                      </button>
                    </>
                  )}
                  {s.status !== "PENDING" && (
                    <button
                      onClick={() => navigate(`/startup/${s.id}`)}
                      className="flex-1 md:flex-none border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                    >
                      View Details
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "users" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((u) => (
            <div key={u.id} className="card group hover:border-blue-500 dark:hover:border-emerald-500 transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#0B0F0E] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-emerald-500 font-bold text-lg transition-colors group-hover:scale-110">
                  {u.name?.[0]?.toUpperCase() || u.email[0].toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-emerald-500 transition-colors">{u.name || "Unnamed User"}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate max-w-[180px]">{u.email}</p>
                </div>
              </div>
              <div className="flex justify-between items-center border-t border-slate-100 dark:border-white/5 pt-4">
                <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                  u.role?.replace(/^ROLE_/, "") === "FOUNDER" ? "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400" :
                  u.role?.replace(/^ROLE_/, "") === "INVESTOR" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-500" :
                  "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400"
                }`}>
                  {u.role}
                </span>
                <button
                  onClick={() => navigate(`/users/${u.id}`)}
                  className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
