/* eslint-disable @typescript-eslint/no-unused-vars */
import { useQueryClient } from "@tanstack/react-query";
import type { BoardResponseType } from "../../types/boardType";
import type { Response } from "../../types/response";
import Button from "../Button";
import Modal from "../Modals/Modal";
import useDeleteBoard from "../../hooks/useDeleteBoard";
import { useParams } from "react-router-dom";

type Props = {
  isOpen: boolean;
  closeModal: () => void;
};

const DeleteBoardModal = ({ closeModal, isOpen }: Props) => {
  const { id: boardId } = useParams();
  const queryClient = useQueryClient();
  const boards = queryClient.getQueryData<Response<BoardResponseType[]>>([
    "boards",
  ]);
  const board = boards?.results.find((b) => b._id === boardId);

  const { mutate } = useDeleteBoard();

  const onDelete = () => {
    mutate(board?._id);
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal}>
      <h4 className="font-bold text-lg text-RED">Delete this board?</h4>
      <p className="text-sm text-MEDIUM_GREY font-medium mt-4">
        Are you sure you want to delete the ‘{board?.name}’ board? This action
        will remove all columns and tasks and cannot be reversed.
      </p>
      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mt-6 ">
        <Button
          className="w-full"
          type="button"
          variant="danger"
          size="small"
          onClick={onDelete}
        >
          Delete
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          size="small"
          onClick={closeModal}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteBoardModal;
