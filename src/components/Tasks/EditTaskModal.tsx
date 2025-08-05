import { useParams } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import type { Response } from "../../types/response";
import type { ColumnResponseType } from "../../types/ColumnTypes";
import { IoClose } from "react-icons/io5";
import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";
import editTaskSchema from "../../schemas/editTaskSchema";
import useUpdateTask from "../../hooks/useUpdateTask";

type Props = {
  isOpen: boolean;
  selectedTaskId: string;
  selectedColumnId: string;
  onClose: () => void;
};

type FormData = z.infer<ReturnType<typeof editTaskSchema>>;

const EditTaskModal = ({
  selectedColumnId,
  selectedTaskId,
  isOpen,
  onClose,
}: Props) => {
  // * GET COLUMN AND TASK FROM CACHE DATA
  const { id } = useParams();
  const queryClient = useQueryClient();
  const columns = queryClient.getQueryData<Response<ColumnResponseType[]>>([
    "columns",
    id,
  ]);
  const columnIds = columns?.results.map((c) => ({ _id: c._id, name: c.name }));
  const column = columns?.results.find((c) => c._id === selectedColumnId);
  const task = column?.tasks.find((t) => t._id === selectedTaskId);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(editTaskSchema(columnIds?.map((c) => c._id))),
    defaultValues: {
      title: task?.title,
      description: task?.description,
      column: column?._id,
      subtasks: task?.subtasks,
    },
  });

  const { append, fields, remove } = useFieldArray({
    control,
    name: "subtasks",
  });

  const { mutate } = useUpdateTask(id);

  const onSubmit = (data: FormData) => {
    mutate({ _id: task?._id, task: data });
    onClose();
  };

  if (!task)
    return (
      <p className="text-2xl font-semibold text-MEDIUM_GREY">Task not found</p>
    );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[450px] overflow-y-auto "
    >
      <h2 className="mb-5 text-lg font-bold text-BLACK dark:text-WHITE">
        Edit Task
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Input
          register={register("title")}
          id="title"
          error={errors.title?.message}
          label="Title"
          placeholder="e.g Take coffee break"
        />
        <Input
          register={register("description")}
          error={errors.description?.message}
          id="description"
          inputType="textarea"
          label="Description"
          placeholder="e.g. It’s always good to take a break. This 15 minute break will 
                            recharge the batteries a little."
        />

        {/* SUBTASKS */}
        <div>
          <label className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE">
            Subtasks
          </label>
          <div className="mb-3 space-y-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center space-x-2">
                <div className="w-full">
                  <Input
                    register={register(`subtasks.${index}.title`)}
                    error={errors.subtasks?.[index]?.title?.message}
                    id={`subtasks.${index}.title`}
                    placeholder="e.g Make coffee"
                  />
                  <div className="flex items-center space-x-2 mt-1">
                    <div>
                      <Input
                        type="checkbox"
                        register={register(`subtasks.${index}.isCompleted`)}
                      />
                    </div>
                    <p className="text-BLACK dark:text-WHITE font-semibold text-xs">
                      isCompleted
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => remove(index)}
                  className=" text-2xl font-bold text-RED "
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
            onClick={() => append({ title: "", isCompleted: false })}
          >
            + Add New Subtask
          </Button>
        </div>

        {/* SELECT ELEMENT */}
        <div>
          <label
            htmlFor="column"
            className="block mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
          >
            Status
          </label>
          <select {...register("column")} className="select-input" id="column">
            {columnIds?.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <Button size="large" type="submit" variant="primary">
          Save Changes
        </Button>
      </form>
    </Modal>
  );
};

export default EditTaskModal;
