import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className: string;
  onClick: () => void;
};

const PopupBtn = ({ children, className, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`font-medium text-sm hover:font-semibold focus:outline-none focus:font-semibold ${className}`}
    >
      {children}
    </button>
  );
};

export default PopupBtn;
