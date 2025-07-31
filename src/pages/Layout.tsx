import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import useGetCurrentUser from "../hooks/useGetCurrentUser";
import useStore from "../store/store";

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // * FETCH CURRENT USER -> SAVE TO GLOBAL STATE
  const { data } = useGetCurrentUser();
  const setUser = useStore((s) => s.setUser);
  setUser(data?.results);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar only shown on lg+ screens */}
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
