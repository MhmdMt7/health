import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUserMd,
  FaUserInjured,
  FaClinicMedical,
  FaHome,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "الاستقبال", icon: FaHome },
    { path: "/doctor", label: "الطبيب", icon: FaUserMd },
    { path: "/pharmacy", label: "الصيدلية", icon: FaClinicMedical },
  ];

  const handleLogout = () => {
    console.log("تم تسجيل الخروج ✅");
  };

  return (
    <motion.nav
      className="bg-white/80 backdrop-blur-md border-b shadow-sm fixed top-0 left-0 right-0 z-50 "
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* الشعار */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <FaUserInjured className="text-3xl text-blue-600" />
          <span className="text-xl font-bold text-gray-800 tracking-tight">
            الوحدة الصحية
          </span>
        </motion.div>

        {/* زر القائمة (موبايل) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-gray-700 focus:outline-none"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>

        {/* روابط الديسكتوب */}
        <div className="hidden lg:flex items-center space-x-2 space-x-reverse">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <FaSignOutAlt size={18} />
            خروج
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lg:hidden bg-white border-t shadow-md flex flex-col items-center space-y-2 py-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg w-4/5 justify-center ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon />
                  {item.label}
                </Link>
              );
            })}

            <button
              onClick={() => {
                setMenuOpen(false);
                handleLogout();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg w-4/5 justify-center text-gray-700 hover:text-red-600 hover:bg-red-50 transition-all"
            >
              <FaSignOutAlt />
              خروج
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
