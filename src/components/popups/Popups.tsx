import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const Popups = ({ children }: Props) => {
  return (
    <div className="flex flex-col items-start space-y-4 w-48 shadow-md  bg-BG_LIGHT dark:bg-BG_DARK rounded-lg p-4">
      {children}
    </div>
  );
};

export default Popups;
