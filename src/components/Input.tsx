import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";

type Props = {
  id?: string;
  type?: string;
  label?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  inputType?: "input" | "textarea";
  register: UseFormRegisterReturn;
};

const Input = ({
  id,
  type,
  label,
  error,
  register,
  placeholder,
  disabled = false,
  inputType = "input",
}: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const typeOfTextInput = type === "password" && showPassword ? "text" : type;

  return (
    <div className="w-full">
      <div>
        {label && (
          <label
            className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
            htmlFor={id}
          >
            {label}
          </label>
        )}
        {inputType === "input" ? (
          <div className="relative">
            <input
              id={id}
              disabled={disabled}
              type={typeOfTextInput}
              {...register}
              placeholder={placeholder}
              className={`input ${error && "border-RED focus:border-RED"}`}
            />
            {type === "password" && (
              <div
                onClick={togglePasswordVisibility}
                className="absolute cursor-pointer right-3 top-2  text-MEDIUM_GREY"
              >
                {showPassword ? (
                  <MdVisibilityOff size={24} />
                ) : (
                  <MdVisibility size={24} />
                )}
              </div>
            )}
          </div>
        ) : (
          <textarea
            id={id}
            {...register}
            placeholder={placeholder}
            className={`h-32 resize-none input ${
              error && "border-RED focus:border-RED"
            }`}
          />
        )}
        {error && <small className="text-RED">{error}</small>}
      </div>
    </div>
  );
};

export default Input;
