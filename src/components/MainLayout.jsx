import { Outlet } from "react-router-dom";
import Footer from "./Footer";

// import Header from "./Header"; // لو عندك Header

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      {/* {Header && <Header />} */}

      {/* محتوى الصفحة */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
