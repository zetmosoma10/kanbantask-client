import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const theme = localStorage.getItem("kanban_theme");
    return theme ? JSON.parse(theme) : false;
  });

  toast.error("Error here");

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    localStorage.setItem("kanban_theme", JSON.stringify(isDarkMode));

    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar only shown on lg+ screens */}
      <ToastContainer hideProgressBar={true} theme="colored" pauseOnHover />

      <div className="hidden min-h-screen md:block bg-WHITE dark:bg-DARK_GREY">
        <Sidebar
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          toggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
        />
      </div>

      <div className="grid w-full">
        <Navbar />
        <main
          className={`min-h-screen overflow-hidden bg-BG_LIGHT dark:bg-BG_DARK scrollbar-thin scrollbar-thumb-gray-300`}
        >
          <div className="w-full h-full px-4 py-6 overflow-x-auto overflow-y-hidden scrollbar-thin scrollbar-thumb-gray-300">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
