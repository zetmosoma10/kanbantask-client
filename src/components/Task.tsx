const Task = () => {
  return (
    <div className="px-4 py-6 rounded-lg shadow-md cursor-pointer bg-WHITE dark:bg-DARK_GREY">
      <h3 className="text-base font-bold text-BLACK dark:text-WHITE">
        Lorem, ipsum dolor.
      </h3>
      <span className="text-xs font-bold text-MEDIUM_GREY ">
        0 of 3 subtasks
      </span>
    </div>
  );
};

export default Task;
