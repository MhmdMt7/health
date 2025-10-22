import React from "react";
import { motion } from "framer-motion";
import { FaUserCircle, FaUserInjured, FaClock } from "react-icons/fa";

const ReceptionHeader = ({ user, stats }) => {
  return (
    <div className="flex flex-col m-12 lg:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-lg">
      {/* معلومات المستخدم */}
      <div className="flex items-center space-x-4 space-x-reverse mb-4 lg:mb-0">
        <FaUserCircle className="text-4xl text-blue-600" />
        <div className="text-right">
          <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-gray-500">{user.role}</p>
        </div>
      </div>

      {/* الإحصائيات */}
      <div className="flex flex-wrap gap-4">
        <motion.div
          className="bg-blue-50 rounded-xl p-4 flex items-center space-x-2 space-x-reverse"
          whileHover={{ scale: 1.05 }}
        >
          <FaUserInjured className="text-blue-600 text-2xl" />
          <div className="text-right">
            <p className="text-gray-500 text-sm"> اجمالي المرضي </p>
            <p className="text-gray-800 font-bold text-lg">
              {stats.totalPatients}
            </p>
          </div>
        </motion.div>

        <motion.div
          className="bg-green-50 rounded-xl p-4 flex items-center space-x-2 space-x-reverse"
          whileHover={{ scale: 1.05 }}
        >
          <FaClock className="text-green-600 text-2xl" />
          <div className="text-right">
            <p className="text-gray-500 text-sm">مرضى اليوم</p>
            <p className="text-gray-800 font-bold text-lg">
              {stats.todayPatients}
            </p>
          </div>
        </motion.div>

        <motion.div
          className="bg-yellow-50 rounded-xl p-4 flex items-center space-x-2 space-x-reverse"
          whileHover={{ scale: 1.05 }}
        >
          <FaClock className="text-yellow-600 text-2xl" />
          <div className="text-right">
            <p className="text-gray-500 text-sm">زيارات معلقة</p>
            <p className="text-gray-800 font-bold text-lg">
              {stats.pendingVisits}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ReceptionHeader;
