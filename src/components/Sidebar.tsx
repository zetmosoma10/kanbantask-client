import { useState } from "react";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { BiSolidHide } from "react-icons/bi";
import Board from "./Boards/Board";
import ToggleTheme from "./ToggleTheme";
import logoDarkIcon from "../assets/logo-dark.svg";
import logoLightIcon from "../assets/logo-light.svg";
import useGetAllBoards from "../hooks/useGetAllBoards";
import AddBoardModal from "./Boards/AddBoardModal";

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
  // ***************
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading } = useGetAllBoards();

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <aside
      className={`hidden md:flex md:flex-col pr-6 justify-between transition-all duration-300 h-full bg-WHITE dark:bg-DARK_GREY border-r border-r-LINE_GREY  pt-8 ${
        isSidebarOpen ? "md:min-w-[280px] lg:min-w-[300px]" : "w-0 pr-0 pt-0"
      }
      ${isDarkMode ? "border-r-LINE_GREY" : "border-r-LINE_LIGHT"}
      `}
    >
      {/* MODAL */}
      {isModalOpen && (
        <AddBoardModal isOpen={isModalOpen} onClose={closeModal} />
      )}
      <div>
        <div className="mb-10 ml-6">
          {isDarkMode ? (
            <img src={logoLightIcon} />
          ) : (
            <img src={logoDarkIcon} />
          )}
        </div>

        <h4 className="text-xs text-MEDIUM_GREY font-bold uppercase tracking-[2.4px] ml-6">
          All Boards ({data?.count})
        </h4>
        <div className="mt-5">
          {data?.results.map((board) => (
            <Board type="link" id={board._id} key={board._id}>
              {board.name}
            </Board>
          ))}
          <Board onClick={openModal} type="button">
            <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
            <span className="text-base font-bold text-MAIN_PURPLE">
              + Create New Board
            </span>
          </Board>
        </div>
      </div>
      <div className="mt-5 ml-6">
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
