import Button from "../Button";

type Props = {
  onClick: () => void;
};

const EmptyBoard = ({ onClick }: Props) => {
  return (
    <div className="flex flex-col items-center">
      <p className="text-lg text-center font-bold text-MEDIUM_GREY mb-7 ">
        This board is empty. Create a new column to get started.
      </p>
      <Button
        variant="primary"
        size="small"
        className="max-w-[15rem]"
        onClick={onClick}
      >
        + Add New Column
      </Button>
    </div>
  );
};

export default EmptyBoard;
