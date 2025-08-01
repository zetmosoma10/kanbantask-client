/* eslint-disable @typescript-eslint/no-unused-vars */
import type { Response } from "../../types/response";
import type { ColumnResponseType } from "../../types/ColumnTypes";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import useDeleteColumn from "../../hooks/useDeleteColumn";
import Button from "../Button";
import Modal from "../Modals/Modal";

type Props = {
  isOpen: boolean;
  selectedColumn: string;
  onClose: () => void;
};

const DeleteColumnModal = ({ isOpen, onClose, selectedColumn }: Props) => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const columns = queryClient.getQueryData<Response<ColumnResponseType[]>>([
    "columns",
    id,
  ]);
  const column = columns?.results.find((c) => c._id === selectedColumn);

  const { mutate, isPending } = useDeleteColumn(id);

  const onDelete = () => {
    mutate(column?._id, {
      onSuccess: (data) => onClose(),
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h4 className="font-bold text-lg text-RED">Delete this Column?</h4>
      <p className="text-sm text-MEDIUM_GREY font-medium mt-4">
        Are you sure you want to delete the ‘{column?.name}’ column? This action
        will remove all columns and tasks and cannot be reversed.
      </p>
      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mt-6 ">
        <Button
          className="w-full"
          disabled={isPending}
          type="button"
          variant="danger"
          size="small"
          onClick={onDelete}
        >
          {isPending ? "Deleting..." : "Delete"}
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          size="small"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteColumnModal;
