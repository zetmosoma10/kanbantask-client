import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  onClose: () => void;
};

const Popups = ({ children, onClose }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      console.log(event.target);
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={modalRef}
      className="flex flex-col items-start space-y-4 w-48 shadow-md  bg-BG_LIGHT dark:bg-BG_DARK rounded-lg p-4"
    >
      {children}
    </div>
  );
};

export default Popups;
