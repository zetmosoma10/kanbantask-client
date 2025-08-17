import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { AnimatePresence } from "motion/react";
import { IoClose } from "react-icons/io5";
import { useQueryClient } from "@tanstack/react-query";
import type { BoardType } from "../../types/Board";
import type { Response } from "../../types/response";
import Board from "../Boards/Board";
import ToggleTheme from "../ToggleTheme";
import Modal from "./Modal";
import AddBoardModal from "../Boards/AddBoardModal";
import useStore from "../../store/store";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const MobileNav = ({ isOpen, onClose }: Props) => {
  const [isAddBoardModalOpen, setIsAddBoardModalOpen] = useState(false);

  const { id: boardId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const token = useStore((s) => s.token);
  const boards = queryClient.getQueryData<Response<BoardType[]>>(["boards"]);

  // * MODAL HANDLERS
  const onOpenAddBoardModal = () => {
    setIsAddBoardModalOpen(true);
  };

  const onCloseAddBoardModal = () => {
    setIsAddBoardModalOpen(false);
  };

  useEffect(() => {
    if (boards && boards.results.length > 0 && !boardId) {
      navigate(`/board/${boards.results[0]._id}`, { replace: true });
    }
  }, [boards, boardId, navigate]);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className="max-h-[350px] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          {token && (
            <h4 className="text-xs text-MEDIUM_GREY font-bold uppercase tracking-[2.4px] ml-6">
              All Boards ({boards?.results.length})
            </h4>
          )}
          <button
            onClick={onClose}
            className="text-MEDIUM_GREY font-semibold text-lg hover:text-MAIN_PURPLE active:text-WHITE active:bg-MAIN_PURPLE p-1 focus:outline-none focus:rounded-md place-self-end"
          >
            <IoClose className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-5 mb-3">
          {boards?.results.map((board) => (
            <Board onClick={onClose} key={board._id} id={board._id} type="link">
              {board.name}
            </Board>
          ))}
          <Board onClick={onOpenAddBoardModal} type="button">
            <MdOutlineSpaceDashboard className="text-2xl text-MAIN_PURPLE" />{" "}
            <span className="text-base font-bold text-MAIN_PURPLE">
              + Create New Board
            </span>
          </Board>
        </div>
        <ToggleTheme />
      </Modal>

      <AnimatePresence>
        {isAddBoardModalOpen && (
          <AddBoardModal
            isOpen={isAddBoardModalOpen}
            onClose={onCloseAddBoardModal}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileNav;
