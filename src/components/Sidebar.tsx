import { MdOutlineSpaceDashboard } from "react-icons/md";
import { BiSolidHide } from "react-icons/bi";
import Board from "./Board";
import ToggleTheme from "./ToggleTheme";
import logoDarkIcon from "../assets/logo-dark.svg";
// import logoLightIcon from "../assets/logo-light.svg";

const Sidebar = () => {
  return (
    <aside className="flex flex-col pr-6 justify-between h-screen bg-WHITE dark:bg-DARK_GREY  w-[300px] pt-8">
      <div>
        <div className="ml-6">
          <img src={logoDarkIcon} />
        </div>
        <h4 className="text-xs text-MEDIUM_GREY font-bold mt-[54px] uppercase tracking-[2.4px] ml-6">
          All Boards (4)
        </h4>
        <div className="mt-5">
          <Board type="link">Design</Board>
          <Board type="link">Development</Board>
          <Board type="link">Testing</Board>
          <Board type="button">
            <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
            <span className="text-base font-bold text-MAIN_PURPLE">
              + Create New Board
            </span>
          </Board>
        </div>
      </div>
      <div className="ml-6">
        <ToggleTheme />
        <div>
          <Board type="button">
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
