import Button from "../Button";
import Modal from "../Modals/Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const DeleteTaskModal = ({ onClose, isOpen }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h4 className="font-bold text-lg text-RED">Delete this task?</h4>
      <p className="text-sm text-MEDIUM_GREY font-medium mt-4">
        Are you sure you want to delete the ‘Build settings UI’ task and its
        subtasks? This action cannot be reversed.
      </p>
      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mt-6 ">
        <Button
          className="w-full"
          variant="danger"
          size="small"
          onClick={onClose}
        >
          Delete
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

export default DeleteTaskModal;
