import type { ReactNode } from "react";
import { motion } from "motion/react";

const taskVarients = {
  exit: { opacity: 0, scale: 0.8 },
};

type Props = {
  children: ReactNode;
  onClick: () => void;
};

const Task = ({ children, onClick }: Props) => {
  return (
    <motion.button
      variants={taskVarients}
      exit="exit"
      onClick={onClick}
      className="block w-full text-start  px-4 py-6 rounded-lg shadow-md cursor-pointer overflow-hidden bg-WHITE dark:bg-DARK_GREY focus:outline-none focus:border focus:border-LINE_LIGHT dark:focus:border-LINE_GREY  active:scale-x-95"
    >
      {children}
    </motion.button>
  );
};

export default Task;
