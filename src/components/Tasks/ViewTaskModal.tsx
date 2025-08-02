import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SlOptionsVertical } from "react-icons/sl";
import { IoIosCheckbox } from "react-icons/io";
import { ImCheckboxUnchecked } from "react-icons/im";
import type { Response } from "../../types/response";
import type { ColumnResponseType } from "../../types/ColumnTypes";
import Modal from "../Modals/Modal";

type Props = {
  isOpen: boolean;
  selectedTaskId: string;
  selectedColumn: string;
  onClose: () => void;
};

const ViewTaskModal = ({
  isOpen,
  selectedTaskId,
  selectedColumn,
  onClose,
}: Props) => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  // * GET SELECTED TASK
  const columns = queryClient.getQueryData<Response<ColumnResponseType[]>>([
    "columns",
    id,
  ]);
  const column = columns?.results.find((c) => c._id === selectedColumn);
  const tasks = columns?.results.map((c) => c.tasks).flat();
  const task = tasks?.find((t) => t._id === selectedTaskId);

  if (!task) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[450px] overflow-y-auto "
    >
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg text-BLACK dark:text-WHITE">
          {task.title}
        </h2>
        <SlOptionsVertical className="text-MEDIUM_GREY cursor-pointer" />
      </div>
      <p className="text-sm font-medium text-MEDIUM_GREY mt-5">
        {task.description}
      </p>
      <div className="my-5">
        <p className="text-xs font-bold text-MEDIUM_GREY">
          Subtasks ({task.subtasks.filter((t) => t.isCompleted).length} of{" "}
          {task.subtasks.length})
        </p>
        <div className="mt-4 space-y-3">
          {task.subtasks.map((t) => (
            <div
              key={t._id}
              className="flex items-center space-x-3 bg-BG_LIGHT dark:bg-BG_DARK px-3 pt-3 pb-4 rounded-[4px]"
            >
              {t.isCompleted ? (
                <IoIosCheckbox className="text-MAIN_PURPLE w-5 h-5" />
              ) : (
                <ImCheckboxUnchecked className="text-BLACK dark:text-WHITE w-4 h-4" />
              )}
              <span
                className={`text-xs font-bold ${
                  t.isCompleted
                    ? "line-through text-MEDIUM_GREY"
                    : "text-BLACK dark:text-WHITE"
                } `}
              >
                {t.title}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-bold text-xs text-MEDIUM_GREY">Current Status</p>
        <p className="text-base text-BLACK dark:text-WHITE font-semibold mt-2 border border-MAIN_PURPLE px-3 py-2 rounded-md bg-transparent">
          {column?.name}
        </p>
      </div>
    </Modal>
  );
};

export default ViewTaskModal;
