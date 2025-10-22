import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHospitalUser,
  FaUserMd,
  FaPills,
  FaUserShield,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Sidebar = () => {
  const navItems = [
    { to: "/", label: "الاستقبال", icon: <FaHospitalUser /> },
    { to: "/doctor", label: "الطبيب", icon: <FaUserMd /> },
    { to: "/pharmacy", label: "الصيدلية", icon: <FaPills /> },
    { to: "/admin", label: "الإدارة", icon: <FaUserShield /> },
  ];

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="hidden md:flex flex-col w-64 bg-base-100 shadow-xl border-r border-gray-200"
    >
      {/* Logo */}
      <div className="h-20 flex items-center justify-center border-b border-gray-200">
        <h1 className="text-2xl font-bold text-primary">🏥 Health Unit</h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? "bg-primary text-white shadow-md"
                  : "text-gray-600 hover:bg-primary/10 hover:text-primary"
              }`
            }
          >
            <span className="text-lg">{icon}</span>
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Health Unit
      </div>
    </motion.aside>
  );
};

export default Sidebar;
