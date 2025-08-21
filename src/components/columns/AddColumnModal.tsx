import { z } from "zod";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Modal from "../Modals/Modal";
import ErrorMessage from "../ErrorMessage";
import Input from "../Input";
import Button from "../Button";
import useCreateColumn from "../../hooks/useCreateColumn";
import LoadingSpinner from "../LoadingSpinner";
import columnSchema from "../../schemas/columnSchema";

type FormData = z.infer<typeof columnSchema>;

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const AddColumnModal = ({ isOpen, onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(columnSchema) });

  const { id } = useParams();
  const navigate = useNavigate();
  const { mutate, isPending, error } = useCreateColumn(id);
  const queryClient = useQueryClient();

  const onSubmit = (data: FormData) => {
    mutate(
      { name: data.name, boardId: id },
      {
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
      }
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Add New Column
      </h2>
      {axios.isAxiosError(error) && (
        <ErrorMessage message={error.response?.data.message} />
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          register={register("name")}
          id="name"
          error={errors.name?.message}
          label="Column Name"
          placeholder="e.g Todo"
        />
        <Button
          size="large"
          disabled={isPending}
          variant="primary"
          className="mt-4"
        >
          {isPending ? <LoadingSpinner /> : "Create New Column"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddColumnModal;
