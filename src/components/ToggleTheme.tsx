import { IoSunny } from "react-icons/io5";
import { IoMoonSharp } from "react-icons/io5";

type Props = {
  isDarkMode: boolean;
  toggleTheme: () => void;
};

const ToggleTheme = ({ toggleTheme, isDarkMode }: Props) => {
  return (
    <div className="flex items-center justify-center py-4 rounded-md bg-BG_LIGHT dark:bg-BG_DARK">
      <div className="flex items-center space-x-5">
        <IoSunny className="w-[18px] h-[18px] text-MEDIUM_GREY" />
        <label
          onClick={toggleTheme}
          className="relative inline-flex items-center cursor-pointer"
        >
          {/* <input type="checkbox"  className="sr-only peer" /> */}
          <div
            className={`w-10 h-5 duration-300 bg-MAIN_PURPLE rounded-full group peer  after:duration-300 after:bg-WHITE  after:rounded-full after:absolute after:h-[14px] after:w-[14px] after:top-1 after:left-1 after:flex after:justify-center after:items-center ${
              isDarkMode ? "after:translate-x-4" : ""
            }  `}
          />
        </label>
        <IoMoonSharp className="w-[18px] h-[18px] text-MEDIUM_GREY" />
      </div>
    </div>
  );
};

export default ToggleTheme;
