import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProfileLoadingSkeleton = () => {
  const [isDarkMode, _setIsDarkMode] = useState(() =>
    JSON.parse(localStorage.getItem("kanban_theme") || "true")
  );

  return (
    <div className="min-h-screen px-4 pb-11 max-container bg-BG_LIGHT  dark:bg-BG_DARK pt-10">
      <div className="max-w-3xl p-8 mx-auto bg-WHITE dark:bg-DARK_GREY shadow-lg rounded-2xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-32 h-32  rounded-full">
            <Skeleton
              className="h-full w-full rounded-full "
              borderRadius="100%"
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
          <div className="w-40 mt-3">
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
          <div className="w-28">
            <Skeleton
              className="w-28 bg-BG_LIGHT  dark:bg-BG_DARK"
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
        </div>
        {/* Info Section */}
        <div className="mt-8 space-y-3">
          <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
          <div className="mt-3">
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
          <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
            <Skeleton
              baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
              highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
            />
          </div>
          {/* Buttons Section */}
          <div className="flex flex-col justify-center gap-4 mt-10 sm:flex-row">
            <div className="w-36 h-26">
              <Skeleton
                className="h-full"
                baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
                highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
              />
            </div>
            <div className="w-36 h-26">
              <Skeleton
                className="h-full "
                baseColor={isDarkMode ? "#20212C" : "#E4EBFA"}
                highlightColor={isDarkMode ? "#2B2C37" : "#F4F7FD"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileLoadingSkeleton;
