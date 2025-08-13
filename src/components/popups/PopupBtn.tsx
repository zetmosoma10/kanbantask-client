import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className: string;
  onClick: () => void;
};

const PopupBtn = ({ children, className, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 font-medium text-sm  w-full text-start p-2 rounded-md hover:bg-LINE_LIGHT dark:hover:bg-LINE_GREY dark:hover:bg-opacity-50  focus:outline-none focus:font-semibold ${className}`}
    >
      {children}
    </button>
  );
};

export default PopupBtn;
