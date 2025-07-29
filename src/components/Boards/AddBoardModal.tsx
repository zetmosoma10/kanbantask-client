import Button from "../Button";
import Input from "../Input";
import Modal from "../Modals/Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const AddBoardModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Add New Board
      </h2>
      <Input label="Board Name" placeholder="e.g Web Design" name="boardName" />
      <Button
        size="large"
        variant="primary"
        className="mt-4"
        onClick={() => console.log("sending http ")}
      >
        Create New Board
      </Button>
    </Modal>
  );
};

export default AddBoardModal;
