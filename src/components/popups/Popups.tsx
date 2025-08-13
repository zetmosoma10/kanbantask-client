import { motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

// Animation Variants
const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
};

type Props = {
  children: ReactNode;
  onClose: () => void;
};

const Popups = ({ children, onClose }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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
    <motion.div
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      ref={modalRef}
      className="flex flex-col items-start space-y-2 w-48 shadow-md  bg-BG_LIGHT dark:bg-BG_DARK rounded-lg p-2"
    >
      {children}
    </motion.div>
  );
};

export default Popups;
