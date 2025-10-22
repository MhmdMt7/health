import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { usePatients } from "../../hooks/usePatients";
import { useVisits } from "../../hooks/useVisits";
import {
  ReceptionHeader,
  ReceptionSidebar,
  PatientSearch,
  PatientRegistration,
  RecentPatients,
} from "./index";

// كومبوننت Card موحد لإعادة الاستخدام
const Card = ({ children, className = "", ...props }) => (
  <motion.div
    className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    {...props}
  >
    {children}
  </motion.div>
);

const ReceptionDashboard = () => {
  const [activeTab, setActiveTab] = useState("search");
  const [searchResults, setSearchResults] = useState(null);

  const {
    patients,
    loading: patientsLoading,
    searchPatient,
    registerPatient,
    getRecentPatients,
  } = usePatients();

  const { loading: visitsLoading, startNewVisit } = useVisits();

  // إحصائيات العرض
  const stats = useMemo(
    () => ({
      totalPatients: patients.length,
      todayPatients: patients.filter(
        (p) =>
          new Date(p.createdAt).toDateString() === new Date().toDateString()
      ).length,
      pendingVisits: 3, // يمكن جلبها من الـ API لاحقًا
    }),
    [patients]
  );

  // معالجة البحث
  const handleSearch = async (searchQuery) => {
    const results = await searchPatient(searchQuery);
    setSearchResults(results?.length > 0 ? results[0] : null);
  };

  // معالجة التسجيل
  const handleRegister = async (patientData) => {
    try {
      await registerPatient(patientData);
      toast.success("تم تسجيل المريض بنجاح!");
      setActiveTab("search");
    } catch (error) {
      toast.error("حدث خطأ أثناء التسجيل");
    }
  };

  // معالجة بدء كشف جديد
  const handleStartVisit = async (patient) => {
    try {
      await startNewVisit(patient);
      toast.success("تم بدء كشف جديد!");
    } catch (error) {
      toast.error("حدث خطأ أثناء بدء الكشف");
    }
  };

  // المستخدم الحالي (مؤقت)
  const currentUser = { name: "أحمد محمد", role: "reception" };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-7xl mx-auto">
        {/* الهيدر */}
        <ReceptionHeader user={currentUser} stats={stats} />

        {/* إحصائيات العرض */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {Object.entries(stats).map(([key, value]) => (
            <Card key={key} className="text-center">
              <p className="text-gray-500 capitalize">
                {key.replace(/([A-Z])/g, " $1")}
              </p>
              <p className="text-2xl font-bold">{value}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
          {/* الشريط الجانبي */}
          <div className="lg:col-span-1">
            <ReceptionSidebar
              activeTab={activeTab}
              onTabChange={setActiveTab}
              stats={stats}
            />
          </div>

          {/* المحتوى الرئيسي */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* تبويب البحث */}
              {activeTab === "search" && (
                <Card key="search">
                  <PatientSearch
                    onSearch={handleSearch}
                    searchResults={searchResults}
                    loading={patientsLoading}
                    onRegisterNew={() => setActiveTab("register")}
                  />
                </Card>
              )}

              {/* تبويب التسجيل */}
              {activeTab === "register" && (
                <Card key="register">
                  <PatientRegistration
                    onRegister={handleRegister}
                    loading={patientsLoading}
                    onCancel={() => setActiveTab("search")}
                  />
                </Card>
              )}

              {/* تبويب أحدث المرضى */}
              {activeTab === "recent" && (
                <Card key="recent">
                  <RecentPatients
                    patients={getRecentPatients()}
                    onStartVisit={handleStartVisit}
                    loading={visitsLoading}
                  />
                </Card>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionDashboard;
