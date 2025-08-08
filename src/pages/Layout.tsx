import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { BiSolidShow } from "react-icons/bi";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "react-toastify/dist/ReactToastify.css";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const theme = localStorage.getItem("kanban_theme");
    return theme ? JSON.parse(theme) : false;
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const onCloseSidebar = () => {
    setIsSidebarOpen(false);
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
    <div className="flex min-h-screen bg-BG_LIGHT dark:bg-BG_DARK">
      {/* Sidebar only shown on lg+ screens */}
      <ToastContainer hideProgressBar={true} theme="colored" pauseOnHover />

      {isSidebarOpen && (
        <div className="hidden min-h-screen md:block bg-WHITE dark:bg-DARK_GREY">
          <Sidebar
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
            onCloseSidebar={onCloseSidebar}
            isSidebarOpen={isSidebarOpen}
          />
        </div>
      )}

      <div className="grid w-full">
        <Navbar />
        <main
          className={`relative min-h-screen overflow-hidden bg-BG_LIGHT dark:bg-BG_DARK scrollbar-thin scrollbar-thumb-gray-300`}
        >
          {/* SHOW SIDEBAR */}
          {!isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="hidden md:block bg-MAIN_PURPLE p-2 rounded-r-lg "
            >
              <BiSolidShow className="text-WHITE h-[24px] w-[24px]" />
            </button>
          )}

          <div className="w-full h-full px-4 py-6 overflow-x-auto overflow-y-hidden scrollbar-thin scrollbar-thumb-gray-300">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
