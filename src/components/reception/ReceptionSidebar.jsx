import React from "react";
import { FaSearch, FaUserPlus, FaHistory } from "react-icons/fa";

const ReceptionSidebar = ({ activeTab, onTabChange, stats }) => {
  const tabs = [
    { key: "search", label: "البحث عن مريض", icon: FaSearch },
    { key: "register", label: "تسجيل مريض جديد", icon: FaUserPlus },
    { key: "recent", label: "أحدث المرضى", icon: FaHistory },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col h-full">
      {/* التبويبات */}
      <div className="flex flex-col gap-2 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`}
            >
              <Icon className="ml-2" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* إحصائيات صغيرة */}
      <div className="mt-auto flex flex-col gap-2 text-right text-gray-700">
        <p>
          المرضى الكلي: <span className="font-bold">{stats.totalPatients}</span>
        </p>
        <p>
          مرضى اليوم: <span className="font-bold">{stats.todayPatients}</span>
        </p>
        <p>
          زيارات معلقة: <span className="font-bold">{stats.pendingVisits}</span>
        </p>
      </div>
    </div>
  );
};

export default ReceptionSidebar;
