import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ColumnGrid from "../components/ColumnGrid";
import Popups from "../components/popups/Popups";
import PopupBtn from "../components/popups/PopupBtn";

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  console.log(isDarkMode);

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
    <div className="m-10">
      <Popups>
        <PopupBtn
          className="text-MEDIUM_GREY"
          onClick={() => console.log("Btn clicked!")}
        >
          Edit Board
        </PopupBtn>
        <PopupBtn
          className="text-RED"
          onClick={() => console.log("Btn clicked!")}
        >
          Delete Board
        </PopupBtn>
      </Popups>
    </div>
  );
};

export default Layout;
