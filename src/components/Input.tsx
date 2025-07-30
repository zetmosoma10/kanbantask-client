import type { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  id: string;
  type?: string;
  label?: string;
  placeholder: string;
  inputType?: "input" | "textarea";
  register: UseFormRegisterReturn;
};

const Input = ({
  id,
  type,
  label,
  register,
  placeholder,
  inputType = "input",
}: Props) => {
  return (
    <div className="w-full">
      {label && (
        <label
          className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      {inputType === "input" ? (
        <input
          id={id}
          type={type}
          {...register}
          placeholder={placeholder}
          className="input"
        />
      ) : (
        <textarea
          id={id}
          {...register}
          placeholder={placeholder}
          className="h-32 resize-none input"
        />
      )}
    </div>
  );
};

export default Input;
