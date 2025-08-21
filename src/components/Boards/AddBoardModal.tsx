import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import useCreateBoard from "../../hooks/useCreateBoard";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import boardSchema from "../../schemas/boardSchema";
import axios from "axios";
import ErrorMessage from "../ErrorMessage";
import LoadingSpinner from "../LoadingSpinner";

type FormData = z.infer<typeof boardSchema>;

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const AddBoardModal = ({ isOpen, onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(boardSchema) });

  const { mutate, isPending, error } = useCreateBoard();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const onSubmit = (data: FormData) => {
    mutate(data, {
      onSuccess: (_data) => {
        onClose();
      },
      onError: (error) => {
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            queryClient.clear();
            navigate("/login", {
              replace: true,
              state: encodeURIComponent("You should login first"),
            });
          }
        }
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Add New Board
      </h2>
      {axios.isAxiosError(error) && (
        <ErrorMessage message={error.response?.data.message} />
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          register={register("name")}
          id="name"
          error={errors.name?.message}
          label="Board Name"
          placeholder="e.g Web Design"
        />
        <Button
          disabled={isPending}
          size="large"
          variant="primary"
          className="mt-4"
        >
          {isPending ? <LoadingSpinner /> : "Create New Board"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddBoardModal;
