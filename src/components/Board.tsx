import { MdOutlineSpaceDashboard } from "react-icons/md";

type Props = {
  children: string;
  type: "link" | "button";
  onClick?: () => void;
};

const Board = ({ children, onClick, type = "button" }: Props) => {
  if (type === "link") {
    return (
      <a
        href="#"
        className="flex items-center space-x-3 hover:bg-MAIN_PURPLE hover:bg-opacity-10 rounded-tr-full rounded-br-full pt-[14px] pb-[15px] pl-[24px] group focus: outline-none focus:bg-MAIN_PURPLE"
      >
        <MdOutlineSpaceDashboard className="text-2xl text-MEDIUM_GREY group-hover:text-MAIN_PURPLE group-focus:text-WHITE" />
        <span className="text-base font-bold text-MEDIUM_GREY group-focus:text-WHITE group-hover:text-MAIN_PURPLE">
          {children}
        </span>
      </a>
    );
  }

  if (type === "button") {
    return (
      <button
        onClick={onClick}
        className="flex items-center space-x-3 pt-[14px] pb-[15px] pl-[24px]"
      >
        <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />
        <span className="text-base font-bold text-MAIN_PURPLE">{children}</span>
      </button>
    );
  }
};

export default Board;
