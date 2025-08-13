import type { ReactNode } from "react";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { NavLink } from "react-router-dom";

type Props = {
  id?: string;
  children: ReactNode;
  type: "link" | "button";
  onClick?: () => void;
};

const Board = ({ children, id, onClick, type = "button" }: Props) => {
  if (type === "link") {
    return (
      <NavLink onClick={onClick} to={`board/${id}`} end>
        {({ isActive }) => (
          <div
            className={`flex items-center space-x-3 hover:bg-MAIN_PURPLE dark:hover:text-MAIN_PURPLE dark:hover:bg-WHITE hover:bg-opacity-10 rounded-tr-full rounded-br-full pt-[14px] pb-[15px] pl-[24px] group focus:outline-none  ${
              isActive ? "bg-MAIN_PURPLE text-WHITE" : ""
            }`}
          >
            <MdOutlineSpaceDashboard
              className={`text-2xl text-MEDIUM_GREY group-hover:text-MAIN_PURPLE ${
                isActive ? "text-WHITE" : ""
              }`}
            />
            <span
              className={`text-base font-bold text-MEDIUM_GREY group-hover:text-MAIN_PURPLE ${
                isActive ? "text-WHITE" : ""
              }`}
            >
              {children}
            </span>
          </div>
        )}
      </NavLink>
    );
  }

  if (type === "button") {
    return (
      <button
        onClick={onClick}
        className="flex items-center space-x-3 pt-[14px] pb-[15px] pl-[24px] active:scale-95"
      >
        {children}
      </button>
    );
  }
};

export default Board;
