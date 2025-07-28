import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ColumnGrid from "../components/ColumnGrid";

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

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
    <div className="grid min-h-screen grid-rows-[auto,1fr] lg:grid-cols-[auto,1fr]`">
      {/* Sidebar only shown on lg+ screens */}
      <div className="hidden md:block row-span-2 min-h-screen">
        <Sidebar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      </div>

      <div className="col-start-2">
        <Navbar />
      </div>
      <main
        className={`col-start-2 overflow-hidden bg-BG_LIGHT dark:bg-BG_DARK scrollbar-thin scrollbar-thumb-gray-300`}
      >
        <div className="h-full w-full overflow-x-auto overflow-y-hidden px-4 py-6  scrollbar-thin scrollbar-thumb-gray-300">
          <ColumnGrid />
        </div>
      </main>
    </div>
  );
};

export default Layout;
