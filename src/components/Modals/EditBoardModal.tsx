import Button from "../Button";
import Input from "../Input";
import Modal from "./Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const EditBoardModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-bold text-lg text-BLACK dark:text-WHITE mb-5">
        Edit Board
      </h2>
      <Input
        label="Board Name"
        placeholder="e.g Web Design"
        name="boardName"
      />
      <Button
        size="large"
        variant="primary"
        className="mt-4"
        onClick={() => console.log("sending http ")}
      >
        Save Changes
      </Button>
    </Modal>
  );
};

export default EditBoardModal;
