import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ColumnGrid from "../components/ColumnGrid";
import AddBoardModal from "../components/Modals/AddBoardModal";
import EditBoardModal from "../components/Modals/EditBoardModal";
import DeleteTaskModal from "../components/Modals/DeleteTaskModal";
import AddTaskModal from "../components/Modals/AddTaskModal";
import EditTaskModal from "../components/Modals/EditTaskModal";
import MobileNav from "../components/Modals/MobileNav";

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isOpen, setIsOpen] = useState(true);

  const onClose = () => {
    setIsOpen(false);
  };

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
    // <div className="flex min-h-screen">
    //   {/* Sidebar only shown on lg+ screens */}
    //   <div className="hidden md:block min-h-screen bg-WHITE dark:bg-DARK_GREY">
    //     <Sidebar
    //       isDarkMode={isDarkMode}
    //       toggleTheme={toggleTheme}
    //       toggleSidebar={toggleSidebar}
    //       isSidebarOpen={isSidebarOpen}
    //     />
    //   </div>

    //   <div className="grid w-full">
    //     <Navbar />
    //     <main
    //       className={`min-h-screen overflow-hidden bg-BG_LIGHT dark:bg-BG_DARK scrollbar-thin scrollbar-thumb-gray-300`}
    //     >
    //       <div className="h-full w-full overflow-x-auto overflow-y-hidden px-4 py-6  scrollbar-thin scrollbar-thumb-gray-300">
    //         <ColumnGrid />
    //       </div>
    //     </main>
    //   </div>
    // </div>
    <MobileNav
      isOpen={isOpen}
      onClose={onClose}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    />
  );
};

export default Layout;
