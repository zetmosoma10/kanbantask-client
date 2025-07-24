type Props = {
  placeholder: string;
  name: string;
  label: string;
};

const Input = ({ placeholder, name, label }: Props) => {
  return (
    <div className="w-full">
      <label
        className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
        htmlFor={name}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        placeholder={placeholder}
        className="w-full text-sm text-BLACK dark:text-WHITE bg-WHITE dark:bg-transparent font-medium border border-MEDIUM_GREY border-opacity-25 pt-2 pb-[9px] indent-4 focus:outline-none focus:border-MAIN_PURPLE  rounded-[4px] placeholder:text-BLACK placeholder:text-opacity-25 dark:placeholder:text-WHITE dark:placeholder:text-opacity-25 placeholder:text-xs placeholder:font-medium"
      />
    </div>
  );
};

export default Input;
