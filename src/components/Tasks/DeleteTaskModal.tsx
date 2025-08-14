import { useParams } from "react-router-dom";
import useDeleteTask from "../../hooks/useDeleteTask";
import Button from "../Button";
import Modal from "../Modals/Modal";
import { useQueryClient } from "@tanstack/react-query";
import type { Response } from "../../types/Response";
import type { ColumnResponseType } from "../../types/ColumnTypes";

type Props = {
  isOpen: boolean;
  selectedTaskId: string;
  selectedColumnId: string;
  onClose: () => void;
};

const DeleteTaskModal = ({
  selectedTaskId,
  selectedColumnId,
  onClose,
  isOpen,
}: Props) => {
  const { id } = useParams();
  const { mutate } = useDeleteTask(id);

  const queryClient = useQueryClient();
  const columns = queryClient.getQueryData<Response<ColumnResponseType[]>>([
    "columns",
    id,
  ]);
  const column = columns?.results.find((c) => c._id === selectedColumnId);
  const task = column?.tasks.find((t) => t._id === selectedTaskId);

  const shortTitle = task?.title.slice(0, 12);
  const ellipses = task && task.title.length > 12 ? "..." : "";

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h4 className="font-bold text-lg text-RED">Delete this task?</h4>
      <p className="text-sm text-MEDIUM_GREY font-medium mt-4">
        Are you sure you want to delete the ‘{shortTitle}
        {ellipses}’ task and its subtasks? This action cannot be reversed.
      </p>
      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mt-6 ">
        <Button
          className="w-full"
          variant="danger"
          type="button"
          size="small"
          onClick={() => {
            mutate(selectedTaskId);
            onClose();
          }}
        >
          Delete
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          size="small"
          type="button"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteTaskModal;
