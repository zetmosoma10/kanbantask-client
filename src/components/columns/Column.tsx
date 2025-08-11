import { useEffect, useMemo, useState } from "react";
import type { ColumnResponseType } from "../../types/ColumnTypes";
import { SlOptionsVertical } from "react-icons/sl";
import Task from "../Tasks/Task";
import Popups from "../popups/Popups";
import PopupBtn from "../popups/PopupBtn";

type Props = {
  column: ColumnResponseType;
  onOpenDeleteColumnModal: () => void;
  onOpenViewTaskModal: () => void;
  onOpenAddTaskModal: () => void;
  onSelectedTask: (_id: string) => void;
  onSelectedColumn: (_id: string) => void;
};

const Column = ({
  column,
  onSelectedColumn,
  onSelectedTask,
  onOpenAddTaskModal,
  onOpenViewTaskModal,
  onOpenDeleteColumnModal,
}: Props) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  // * RANDOM COLORS
  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-orange-500",
    "bg-teal-500",
  ];

  // * PICK RANDOM COLOR
  const color = useMemo(() => {
    const index = Math.floor(Math.random() * colors.length);
    return colors[index];
  }, []);

  return (
    <div onClick={() => onSelectedColumn(column._id)} className="w-72">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className={`w-4 h-4 ${color} rounded-full`}></span>
          <p className="text-xs text-MEDIUM_GREY tracking-[2.4px] uppercase font-bold">
            {column.name} ({column.count})
          </p>
        </div>

        {/* POPUP */}
        <div className="relative">
          <button
            onClick={openPopup}
            className="p-2 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
          >
            <SlOptionsVertical className=" text-MEDIUM_GREY group-hover:text-WHITE group-focus:text-WHITE" />
          </button>
          {isPopupOpen && (
            <div className="absolute z-10 right-0 top-[30px]">
              <Popups onClose={closePopup}>
                <PopupBtn
                  className="text-MEDIUM_GREY"
                  onClick={() => {
                    // onSelectedColumn(column._id);
                    onOpenAddTaskModal();
                  }}
                >
                  Add Task
                </PopupBtn>
                <PopupBtn
                  className="text-RED"
                  onClick={() => {
                    // onSelectedColumn(column._id);
                    onOpenDeleteColumnModal();
                  }}
                >
                  Delete Column
                </PopupBtn>
              </Popups>
            </div>
          )}
        </div>
      </header>

      <div className="mt-6 space-y-4 ">
        {column.tasks.length > 0 ? (
          column.tasks?.map((task) => (
            <Task
              onClick={() => {
                onSelectedTask(task._id);
                onOpenViewTaskModal();
              }}
              key={task._id}
            >
              <h3 className="text-base font-bold text-BLACK dark:text-WHITE">
                {task.title}
              </h3>
              <span className="text-xs font-bold text-MEDIUM_GREY ">
                {task.subtasks.filter((s) => s.isCompleted).length} of{" "}
                {task.subtasks.length} subtasks
              </span>
            </Task>
          ))
        ) : (
          <p className="text-sm font-medium text-center text-BLACK dark:text-WHITE">
            Empty column
          </p>
        )}
      </div>
    </div>
  );
};

export default Column;
