import type { ReactNode } from "react";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { Link } from "react-router-dom";

type Props = {
  id?: string;
  name?: string;
  children: ReactNode;
  type: "link" | "button";
  onClick?: () => void;
};

const Board = ({ children, id, name, onClick, type = "button" }: Props) => {
  if (type === "link") {
    return (
      <Link
        to={`/board-${name}-${id}`}
        className="flex items-center space-x-3 hover:bg-MAIN_PURPLE dark:hover:text-MAIN_PURPLE dark:hover:bg-WHITE hover:bg-opacity-10 rounded-tr-full rounded-br-full pt-[14px] pb-[15px] pl-[24px] group focus: outline-none focus:bg-MAIN_PURPLE"
      >
        <MdOutlineSpaceDashboard className="text-2xl text-MEDIUM_GREY group-hover:text-MAIN_PURPLE group-focus:text-WHITE" />
        <span className="text-base font-bold text-MEDIUM_GREY group-focus:text-WHITE group-hover:text-MAIN_PURPLE">
          {children}
        </span>
      </Link>
    );
  }

  if (type === "button") {
    return (
      <button
        onClick={onClick}
        className="flex items-center space-x-3 pt-[14px] pb-[15px] pl-[24px]"
      >
        {children}
      </button>
    );
  }
};

export default Board;
