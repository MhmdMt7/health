import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import "./index.css";

// Layout & Auth
import { Layout } from "./components/layout";
import Login from "./components/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Dashboards
import { ReceptionDashboard } from "./components/reception";
import DoctorDashboard from "./components/doctor/DoctorDashboard";
import PharmacyDashboard from "./components/pharmacy/PharmacyDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import MainLayout from "./components/MainLayout";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-100">
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<MainLayout />}/>
      
            {/* 🟢 Public Routes */}

            <Route
              path="/login"
              element={
                
                <PageWrapper>
                  <Login />
                </PageWrapper>
                
              }
            />

            {/* 🔐 Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute allowedRoles={["reception", "admin"]}>
                  <Layout>
                    <PageWrapper>
                      <ReceptionDashboard />
                    </PageWrapper>
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/doctor"
              element={
                <ProtectedRoute allowedRoles={["doctor", "admin"]}>
                  <Layout>
                    <PageWrapper>
                      <DoctorDashboard />
                    </PageWrapper>
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/pharmacy"
              element={
                <ProtectedRoute allowedRoles={["pharmacy", "admin"]}>
                  <Layout>
                    <PageWrapper>
                      <PharmacyDashboard />
                    </PageWrapper>
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Layout>
                    <PageWrapper>
                      <AdminDashboard />
                    </PageWrapper>
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* 🧪 Test Route */}
            <Route
              path="/test"
              element={
                <Layout>
                  <PageWrapper>
                    <ReceptionDashboard />
                  </PageWrapper>
                </Layout>
              }
            />
          </Routes>
        </AnimatePresence>

        {/* 🍞 Toaster Notifications */}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            className: "rtl",
            style: {
              direction: "rtl",
              textAlign: "right",
              fontFamily: "Cairo, Segoe UI, sans-serif",
            },
          }}
        />
      </BrowserRouter>
    </div>
  );
}

/* 🌀 Animation Wrapper for Smooth Page Transitions */
function PageWrapper({ children }) {
  return (
    <motion.div
      className="min-h-screen"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default App;
