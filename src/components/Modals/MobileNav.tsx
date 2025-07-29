import { MdOutlineSpaceDashboard } from "react-icons/md";
import Board from "../Boards/Board";
import ToggleTheme from "../ToggleTheme";
import Modal from "./Modal";
import { IoClose } from "react-icons/io5";

type Props = {
  isOpen: boolean;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onClose: () => void;
};

const MobileNav = ({ isOpen, onClose, isDarkMode, toggleTheme }: Props) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[350px] overflow-y-auto"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs text-MEDIUM_GREY font-bold uppercase tracking-[2.4px] ml-6">
          All Boards (4)
        </h4>
        <button className="text-MEDIUM_GREY font-semibold text-lg hover:text-MAIN_PURPLE">
          <IoClose />
        </button>
      </div>
      <div className="mt-5 mb-3">
        <Board type="link">Testing</Board>
        <Board type="link">Testing</Board>
        <Board type="button">
          <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
          <span className="text-base font-bold text-MAIN_PURPLE">
            + Create New Board
          </span>
        </Board>
      </div>
      <ToggleTheme isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
    </Modal>
  );
};

export default MobileNav;
