// components/Modal.tsx
import { useEffect } from "react";

interface Props {
  isOpen: boolean;
  className?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children, className }: Props) => {
  // Close on ESC key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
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
