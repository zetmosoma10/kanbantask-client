const Task = () => {
  return (
    <div className="bg-WHITE dark:bg-DARK_GREY rounded-lg max-w-[268px] px-4 py-6 shadow-md cursor-pointer">
      <h3 className="font-bold text-base text-BLACK dark:text-WHITE">
        Lorem, ipsum dolor.
      </h3>
      <span className="font-bold text-xs text-MEDIUM_GREY ">
        0 of 3 subtasks
      </span>
    </div>
  );
};

export default Task;
