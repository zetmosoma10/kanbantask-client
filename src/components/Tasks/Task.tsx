import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  onClick: () => void;
};

const Task = ({ children, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className="block w-full text-start  px-4 py-6 rounded-lg shadow-md cursor-pointer bg-WHITE dark:bg-DARK_GREY focus:outline-none focus:border focus:border-LINE_LIGHT dark:focus:border-LINE_GREY  active:scale-x-95"
    >
      {children}
    </button>
  );
};

export default Task;
