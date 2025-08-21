import { z } from "zod";
import { useNavigate, useParams } from "react-router-dom";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoClose } from "react-icons/io5";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import taskSchema from "../../schemas/taskSchema";
import useCreateTask from "../../hooks/useCreateTask";
import LoadingSpinner from "../LoadingSpinner";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

type FormData = z.infer<typeof taskSchema>;

type Props = {
  isOpen: boolean;
  selectedColumn: string;
  onClose: () => void;
};

const AddTaskModal = ({ isOpen, selectedColumn, onClose }: Props) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      subtasks: [{ title: "" }],
    },
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate, isPending } = useCreateTask(id);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "subtasks",
  });

  const onSubmit = (data: FormData) => {
    mutate(
      {
        ...data,
        column: selectedColumn,
        board: id,
      },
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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[450px] overflow-y-auto "
    >
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Add New Task
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <Input
            register={register("title")}
            error={errors.title?.message}
            id="title"
            label="Title"
            placeholder="e.g Take coffee break"
          />
        </div>
        <div className="my-3">
          <Input
            register={register("description")}
            error={errors.description?.message}
            id="description"
            inputType="textarea"
            label="Description"
            placeholder="e.g. It’s always good to take a break. This 15 minute break will 
          recharge the batteries a little."
          />
        </div>
        <div className="mb-5">
          <label className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE">
            Subtasks
          </label>
          <div className="space-y-2 mb-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center space-x-2">
                <Input
                  register={register(`subtasks.${index}.title`)}
                  error={errors.subtasks?.[index]?.title?.message}
                  id={`subtasks.${index}.title`}
                  placeholder="e.g Make coffee"
                />
                <button
                  onClick={() => remove(index)}
                  className="text-RED font-bold text-2xl"
                >
                  <IoClose />
                </button>
              </div>
            ))}
          </div>
          <Button
            size="large"
            type="button"
            variant="secondary"
            onClick={() => append({ title: "" })}
          >
            + Add New Subtask
          </Button>
        </div>
        <Button size="large" disabled={isPending} variant="primary">
          {isPending ? <LoadingSpinner /> : "Create Task"}
        </Button>
      </form>
    </Modal>
  );
};

export default AddTaskModal;
