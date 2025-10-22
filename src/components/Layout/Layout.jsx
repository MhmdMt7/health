import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { motion } from "framer-motion";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-base-200 text-gray-800">
      {/* ✅ Sidebar */}
      <Sidebar />

      {/* ✅ المحتوى الرئيسي */}
      <div className="flex flex-col flex-1">
        {/* Navbar */}
        <Navbar />

        {/* Main Content with animation */}
        <motion.main
          className="flex-1 p-6 overflow-y-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default Layout;
