import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SlOptionsVertical } from "react-icons/sl";
import { IoIosCheckbox } from "react-icons/io";
import { ImCheckboxUnchecked } from "react-icons/im";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import type { Response } from "../../types/response";
import type { ColumnResponseType } from "../../types/ColumnTypes";
import Modal from "../Modals/Modal";
import Popups from "../popups/Popups";
import PopupBtn from "../popups/PopupBtn";

type Props = {
  isOpen: boolean;
  selectedTaskId: string;
  selectedColumn: string;
  onClose: () => void;
  onOpenEditTaskModal: () => void;
  onOpenDeleteTaskModal: () => void;
};

const ViewTaskModal = ({
  isOpen,
  selectedTaskId,
  selectedColumn,
  onOpenDeleteTaskModal,
  onOpenEditTaskModal,
  onClose,
}: Props) => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { id } = useParams();
  const queryClient = useQueryClient();

  // * POPUPS HANDLERS
  const onOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const onClosePopup = () => {
    setIsPopupOpen(false);
  };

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
    <div>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className="max-h-[450px] overflow-y-auto "
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-BLACK dark:text-WHITE">
            {task.title}
          </h2>

          <div className="relative">
            <button
              onClick={onOpenPopup}
              className="p-1 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
            >
              <SlOptionsVertical className=" text-MEDIUM_GREY group-hover:text-WHITE group-focus:text-WHITE" />
            </button>

            {/* POPUP MODAL */}
            {isPopupOpen && (
              <div className="absolute right-0 z-20">
                <Popups onClose={onClosePopup}>
                  <PopupBtn
                    className="text-MEDIUM_GREY"
                    onClick={() => {
                      onClose();
                      onOpenEditTaskModal();
                    }}
                  >
                    <RiEdit2Line />
                    <span>Edit Task</span>
                  </PopupBtn>
                  <PopupBtn
                    className="text-RED"
                    onClick={() => {
                      onClose();
                      onOpenDeleteTaskModal();
                    }}
                  >
                    <RiDeleteBinLine />
                    <span>Delete Task</span>
                  </PopupBtn>
                </Popups>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-sm font-medium text-MEDIUM_GREY">
          {task.description}
        </p>

        <div className="my-5">
          <p className="text-xs font-semibold text-MEDIUM_GREY">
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
                  <IoIosCheckbox className="w-5 h-5 text-MAIN_PURPLE" />
                ) : (
                  <ImCheckboxUnchecked className="w-4 h-4 text-BLACK dark:text-WHITE" />
                )}
                <span
                  className={`text-xs font-medium ${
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
          <p className="text-xs font-semibold text-MEDIUM_GREY">
            Current Status
          </p>
          <p className="px-3 py-2 mt-2 text-sm font-medium bg-transparent border rounded-md text-BLACK dark:text-WHITE border-MAIN_PURPLE">
            {column?.name}
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default ViewTaskModal;
