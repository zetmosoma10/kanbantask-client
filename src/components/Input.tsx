type Props = {
  placeholder: string;
  name: string;
  label?: string;
  type?: "input" | "textarea";
};

const Input = ({ placeholder, name, label, type = "input" }: Props) => {
  return (
    <div className="w-full">
      {label && (
        <label
          className="mb-2 text-sm font-bold text-MEDIUM_GREY dark:text-WHITE"
          htmlFor={name}
        >
          {label}
        </label>
      )}
      {type === "input" ? (
        <input
          id={name}
          name={name}
          placeholder={placeholder}
          className="input"
        />
      ) : (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          className="input resize-none h-32"
        />
      )}
    </div>
  );
};

export default Input;
