import Button from "../Button";

const EmptyBoard = () => {
  return (
    <div className="flex flex-col items-center">
      <p className="text-lg text-center font-bold text-MEDIUM_GREY mb-7 ">
        This board is empty. Create a new column to get started.
      </p>
      <Button
        variant="primary"
        size="small"
        className="px-[16px]"
        onClick={() => console.log("Column added")}
      >
        + Add New Column
      </Button>
    </div>
  );
};

export default EmptyBoard;
