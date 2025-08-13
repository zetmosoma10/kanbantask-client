import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { BiSolidShow } from "react-icons/bi";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "react-toastify/dist/ReactToastify.css";
import useStore from "../store/store";
import { motion, AnimatePresence } from "motion/react";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const isDarkMode = useStore((s) => s.isDarkMode);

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
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 300 }}
            exit={{ width: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="hidden min-h-screen md:block bg-WHITE dark:bg-DARK_GREY"
          >
            <Sidebar
              onCloseSidebar={onCloseSidebar}
              isSidebarOpen={isSidebarOpen}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid w-full">
        <Navbar />
        <main
          className={`relative min-h-screen overflow-hidden bg-BG_LIGHT dark:bg-BG_DARK scrollbar-thin scrollbar-thumb-gray-300`}
        >
          {/* SHOW SIDEBAR */}
          {!isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="hidden p-2 rounded-r-lg md:block bg-MAIN_PURPLE "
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
