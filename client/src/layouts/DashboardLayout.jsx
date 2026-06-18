import {
  Bell, ChevronLeft, ChevronRight, LogOut, Menu, Moon, Search, Sun, X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { navByRole } from "../utils/navigation";

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navItems = navByRole[user?.role] || [];

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const sidebarContent = (
    <>
      <div className="sidebar-brand">
        {!collapsed && <span>CampusOne</span>}
        <button type="button" className="icon-btn sidebar-toggle" onClick={() => setCollapsed((v) => !v)}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
      <button type="button" className="btn outline logout-btn" onClick={handleLogout}>
        <LogOut size={16} />
        {!collapsed && "Logout"}
      </button>
    </>
  );

  return (
    <div className={dark ? "app theme-dark" : "app"}>
      <motion.aside
        animate={{ width: collapsed ? 84 : 260 }}
        className="sidebar glass desktop-sidebar"
        transition={{ duration: 0.25 }}
      >
        {sidebarContent}
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}>
            <motion.aside className="sidebar glass mobile-sidebar" initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} onClick={(e) => e.stopPropagation()}>
              <div className="mobile-drawer-header">
                <strong>CampusOne</strong>
                <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)}><X size={18} /></button>
              </div>
              {sidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="content">
        <header className="topbar glass">
          <button type="button" className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={18} /></button>
          <div className="search">
            <Search size={18} />
            <input placeholder="Search students, courses, notices..." aria-label="Search" />
          </div>
          <div className="top-actions">
            <button type="button" className="icon-btn" aria-label="Notifications"><Bell size={18} /></button>
            <button type="button" className="icon-btn" onClick={() => setDark((v) => !v)} aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="profile-chip">
              <div className="avatar">{initials}</div>
              {!collapsed && (
                <div>
                  <p className="profile-name">{user?.name}</p>
                  <p className="small">{user?.role}</p>
                </div>
              )}
            </div>
          </div>
        </header>
        <motion.section
          className="page-shell"
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Outlet />
        </motion.section>
      </main>
    </div>
  );
}
