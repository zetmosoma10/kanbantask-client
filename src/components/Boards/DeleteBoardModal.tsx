import Button from "../Button";
import Modal from "../Modals/Modal";

type Props = {
  modal: boolean;
  closeModal: () => void;
};

const DeleteBoardModal = ({ closeModal, modal }: Props) => {
  return (
    <Modal isOpen={modal} onClose={closeModal}>
      <h4 className="font-bold text-lg text-RED">Delete this board?</h4>
      <p className="text-sm text-MEDIUM_GREY font-medium mt-4">
        Are you sure you want to delete the ‘Platform Launch’ board? This action
        will remove all columns and tasks and cannot be reversed.
      </p>
      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 mt-6 ">
        <Button
          className="w-full"
          variant="danger"
          size="small"
          onClick={closeModal}
        >
          Delete
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          size="small"
          onClick={closeModal}
        >
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteBoardModal;
