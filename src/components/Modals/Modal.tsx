import { useEffect, type MouseEvent } from "react";

interface Props {
  isOpen: boolean;
  className?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children, className }: Props) => {
  // * CLOSE ON ESC KEY PRESS
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleOverlayClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
    >
      <div
        className={`bg-white dark:bg-DARK_GREY rounded-lg shadow-lg max-w-md w-full p-6 relative animate-fadeIn ${className}`}
      >
        {/* Modal Content */}
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
