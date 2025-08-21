import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import type { Response } from "../../types/response";
import type { BoardType } from "../../types/Board";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import editBoardSchema from "../../schemas/editBoardSchema";
import useUpdateBoard from "../../hooks/useUpdateBoard";
import axios from "axios";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type FormData = z.infer<typeof editBoardSchema>;

const EditBoardModal = ({ isOpen, onClose }: Props) => {
  const navigate = useNavigate();
  const { id: boardId } = useParams();
  const { mutate } = useUpdateBoard();
  const queryClient = useQueryClient();
  const boards = queryClient.getQueryData<Response<BoardType[]>>(["boards"]);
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
    mutate(
      { id: boardId, name: data.name! },
      {
        onError: (error) => {
          if (axios.isAxiosError(error) && error.response?.status === 401) {
            queryClient.clear();
            navigate("/login", {
              replace: true,
              state: encodeURIComponent("You should login first"),
            });
          }
        },
      }
    );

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
