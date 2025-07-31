import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useCreateBoard from "../../hooks/useCreateBoard";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import LoadingSpinner from "../LoadingSpinner";
import boardSchema from "../../schemas/boardSchema";
import { z } from "zod";
import axios from "axios";
import ErrorMessage from "../ErrorMessage";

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

  const onSubmit = (data: FormData) => {
    mutate(data, {
      onSuccess: (data) => {
        onClose();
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
          size="large"
          disabled={isPending}
          variant="primary"
          className="mt-4"
          onClick={() => console.log("sending http ")}
        >
          {isPending ? <LoadingSpinner /> : "Create New Board"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddBoardModal;
