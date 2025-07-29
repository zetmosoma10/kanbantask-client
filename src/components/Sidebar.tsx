import { MdOutlineSpaceDashboard } from "react-icons/md";
import { BiSolidHide } from "react-icons/bi";
import Board from "./Boards/Board";
import ToggleTheme from "./ToggleTheme";
import logoDarkIcon from "../assets/logo-dark.svg";
import logoLightIcon from "../assets/logo-light.svg";

type Props = {
  isSidebarOpen: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
  toggleSidebar: () => void;
};

const Sidebar = ({
  isSidebarOpen,
  toggleSidebar,
  toggleTheme,
  isDarkMode,
}: Props) => {
  return (
    <aside
      className={`hidden md:flex md:flex-col pr-6 justify-between transition-all duration-300 h-full bg-WHITE dark:bg-DARK_GREY border-r border-r-LINE_GREY  pt-8 ${
        isSidebarOpen ? "md:min-w-[280px] lg:min-w-[300px]" : "w-0 pr-0 pt-0"
      }
      ${isDarkMode ? "border-r-LINE_GREY" : "border-r-LINE_LIGHT"}
      `}
    >
      <div>
        <div className="ml-6 mb-10">
          {isDarkMode ? (
            <img src={logoLightIcon} />
          ) : (
            <img src={logoDarkIcon} />
          )}
        </div>
        <h4 className="text-xs text-MEDIUM_GREY font-bold uppercase tracking-[2.4px] ml-6">
          All Boards (4)
        </h4>
        <div className="mt-5">
          <Board type="link">Testing</Board>
          <Board type="button">
            <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
            <span className="text-base font-bold text-MAIN_PURPLE">
              + Create New Board
            </span>
          </Board>
        </div>
      </div>
      <div className="ml-6 mt-5">
        {isSidebarOpen && (
          <ToggleTheme isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        )}
        <div>
          <Board onClick={toggleSidebar} type="button">
            <BiSolidHide className="text-2xl text-MEDIUM_GREY" />
            <span className="text-base font-bold text-MEDIUM_GREY">
              Hide Sidebar
            </span>
          </Board>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
