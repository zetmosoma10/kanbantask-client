import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const Task = ({ children }: Props) => {
  return (
    <div className="px-4 py-6 rounded-lg shadow-md cursor-pointer bg-WHITE dark:bg-DARK_GREY">
      {children}
    </div>
  );
};

export default Task;
