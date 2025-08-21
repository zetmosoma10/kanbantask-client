import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { AnimatePresence } from "motion/react";
import type { Response } from "../types/response";
import type { BoardType } from "../types/Board";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { BiSolidHide } from "react-icons/bi";
import Board from "./Boards/Board";
import ToggleTheme from "./ToggleTheme";
import logoDarkIcon from "../assets/logo-dark.svg";
import logoLightIcon from "../assets/logo-light.svg";
import useGetAllBoards from "../hooks/useGetAllBoards";
import AddBoardModal from "./Boards/AddBoardModal";
import axios from "axios";
import LoadingSpinner from "./LoadingSpinner";
import useStore from "../store/store";

type Props = {
  isSidebarOpen: boolean;
  onCloseSidebar: () => void;
};

const Sidebar = ({ isSidebarOpen, onCloseSidebar }: Props) => {
  // ***************
  const { id: boardId } = useParams();
  const navigate = useNavigate();
  const isDarkMode = useStore((s) => s.isDarkMode);
  const token = useStore((s) => s.token);
  const [isAddBoardModalOpen, setIsAddBoardModalOpen] = useState(false);

  const { data, isLoading, error } = useGetAllBoards();
  const queryClient = useQueryClient();
  const cachedBoards = queryClient.getQueryData<Response<BoardType[]>>([
    "boards",
  ]);

  useEffect(() => {
    if (cachedBoards && cachedBoards.results.length > 0 && !boardId) {
      navigate(`/board/${cachedBoards.results[0]._id}`, { replace: true });
    } else if (cachedBoards && cachedBoards.results.length === 0) {
      navigate("/");
    }
  }, [cachedBoards, boardId, navigate]);

  // * MODAL HANDLERS
  const onOpenAddBoardModal = () => {
    if (!token) {
      return navigate("/login", {
        state: encodeURIComponent("You should login first"),
      });
    }

    setIsAddBoardModalOpen(true);
  };

  const onCloseAddBoardModal = () => {
    setIsAddBoardModalOpen(false);
  };

  // * UNAUTHORIZE ERROR
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      queryClient.clear();
      navigate("/login", {
        replace: true,
        state: encodeURIComponent("You should login first"),
      });
    }
  }

  return (
    <aside
      className={`hidden md:flex md:flex-col pr-6 justify-between md:min-w-[280px] lg:min-w-[300px] h-full bg-WHITE dark:bg-DARK_GREY border-r border-r-LINE_GREY  pt-8 ${
        isDarkMode ? "border-r-LINE_GREY" : "border-r-LINE_LIGHT"
      }
      `}
    >
      {/* MODAL */}
      <AnimatePresence>
        {isAddBoardModalOpen && (
          <AddBoardModal
            isOpen={isAddBoardModalOpen}
            onClose={onCloseAddBoardModal}
          />
        )}
      </AnimatePresence>

      <div>
        <div className="mb-10 ml-6">
          {isDarkMode ? (
            <img src={logoLightIcon} />
          ) : (
            <img src={logoDarkIcon} />
          )}
        </div>

        {isLoading ? (
          <LoadingSpinner className="ml-20 text-indigo-700 dark:text-white" />
        ) : (
          <>
            {token && (
              <h4 className="text-xs text-MEDIUM_GREY font-bold uppercase tracking-[2.4px] ml-6">
                All Boards ({data?.count})
              </h4>
            )}
            <div className="mt-5">
              <AnimatePresence>
                {data?.results.map((board) => (
                  <Board type="link" id={board._id} key={board._id}>
                    {board.name}
                  </Board>
                ))}
              </AnimatePresence>
              <Board onClick={onOpenAddBoardModal} type="button">
                <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
                <span className="text-base font-bold text-MAIN_PURPLE">
                  + Create New Board
                </span>
              </Board>
            </div>
          </>
        )}
      </div>

      <div className="mt-5 ml-6">
        {isSidebarOpen && <ToggleTheme />}
        <div>
          <Board onClick={onCloseSidebar} type="button">
            <BiSolidHide className="text-2xl text-MEDIUM_GREY" />
            <span className="text-base font-bold text-MEDIUM_GREY">
              Hide Sidebar
            </span>
          </Board>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
