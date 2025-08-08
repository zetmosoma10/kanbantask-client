type Props = {
  onOpenModal: () => void;
};

const AddColumn = ({ onOpenModal }: Props) => {
  return (
    <div className="flex items-center justify-center  w-72 rounded-md bg-LINE_LIGHT dark:bg-LINE_GREY min-h-screen">
      <button
        onClick={onOpenModal}
        className="font-bold text-2xl text-MEDIUM_GREY hover:text-MAIN_PURPLE "
      >
        + New Column
      </button>
    </div>
  );
};

export default AddColumn;
