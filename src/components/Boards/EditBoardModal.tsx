import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import editBoardSchema from "../../schemas/editBoardSchema";
import useUpdateBoard from "../../hooks/useUpdateBoard";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import type { Response } from "../../types/response";
import type { BoardResponseType } from "../../types/boardType";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormData = z.infer<typeof editBoardSchema>;

const EditBoardModal = ({ isOpen, onClose }: Props) => {
  const { id: boardId } = useParams();
  const { mutate } = useUpdateBoard();
  const queryClient = useQueryClient();
  const boards = queryClient.getQueryData<Response<BoardResponseType[]>>([
    "boards",
  ]);
  const selectedBoard = boards?.results.find((b) => b._id === boardId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(editBoardSchema),
    defaultValues: { name: selectedBoard?.name },
  });

  const onSubmit = (data: FormData) => {
    mutate({ id: boardId, name: data.name! });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Edit Board
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          register={register("name")}
          error={errors.name?.message}
          label="Board Name"
          placeholder="e.g Web Design"
        />
        <Button size="large" variant="primary" className="mt-4">
          Save Changes
        </Button>
      </form>
    </Modal>
  );
};

export default EditBoardModal;
