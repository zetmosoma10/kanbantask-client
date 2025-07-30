import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const EditTaskModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="max-h-[450px] overflow-y-auto "
    >
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Edit Task
      </h2>
      <form className="space-y-3">
        <Input name="title" label="Title" placeholder="e.g Take coffee break" />
        <Input
          inputType="textarea"
          name="description"
          label="Description"
          placeholder="e.g. It’s always good to take a break. This 15 minute break will 
                            recharge the batteries a little."
        />
        <div>
          <label className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE">
            Subtasks
          </label>
          <div className="space-y-2 mb-3">
            <div>
              <Input name="subtasks" placeholder="e.g Make coffee" />
            </div>
            <div>
              <Input name="subtasks" placeholder="e.g Make coffee" />
            </div>
          </div>
          <Button
            size="large"
            variant="secondary"
            onClick={() => console.log("subtask added")}
          >
            + Add New Subtask
          </Button>
        </div>
        <div>
          <label
            htmlFor="status"
            className="block mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
          >
            Status
          </label>
          <select className="select-input" name="" id="status">
            <option value="1">Todo</option>
            <option value="1">Doing</option>
            <option value="1">Done</option>
          </select>
        </div>
        <Button
          size="large"
          className=""
          variant="primary"
          onClick={() => console.log("Save task")}
        >
          Save Changes
        </Button>
      </form>
    </Modal>
  );
};

export default EditTaskModal;
