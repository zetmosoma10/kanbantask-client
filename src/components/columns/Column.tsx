import { SlOptionsVertical } from "react-icons/sl";
import Task from "../Tasks/Task";

const Column = () => {
  return (
    <div className="w-72">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="w-4 h-4 bg-pink-600 rounded-full"></span>
          <p className="text-xs text-MEDIUM_GREY tracking-[2.4px] uppercase font-bold">
            Todo (3)
          </p>
        </div>
        <SlOptionsVertical className="h-4 cursor-pointer text-MEDIUM_GREY hover:text-MAIN_PURPLE" />
      </header>
      <div className="mt-6 space-y-4 ">
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
      </div>
    </div>
  );
};

export default Column;
