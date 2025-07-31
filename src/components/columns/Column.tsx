import { SlOptionsVertical } from "react-icons/sl";
import Task from "../Tasks/Task";
import type { ColumnType } from "../../types/TaskType";

type Props = {
  column: ColumnType;
};

const Column = ({ column }: Props) => {
  return (
    <div className="w-72">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="w-4 h-4 bg-pink-600 rounded-full"></span>
          <p className="text-xs text-MEDIUM_GREY tracking-[2.4px] uppercase font-bold">
            {column.status} ({column.count})
          </p>
        </div>
        <SlOptionsVertical className="h-4 cursor-pointer text-MEDIUM_GREY hover:text-MAIN_PURPLE" />
      </header>
      <div className="mt-6 space-y-4 ">
        {column.tasks?.map((task) => (
          <Task key={task._id}>
            <h3 className="text-base font-bold text-BLACK dark:text-WHITE">
              {task.title}
            </h3>
            <span className="text-xs font-bold text-MEDIUM_GREY ">
              {task.subtasks.filter((s) => s.isCompleted).length} of{" "}
              {task.subtasks.length} subtasks
            </span>
          </Task>
        ))}
      </div>
    </div>
  );
};

export default Column;
