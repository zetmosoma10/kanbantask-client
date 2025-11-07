import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SlOptionsVertical } from "react-icons/sl";
import { FaUserCircle, FaChevronDown } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
import { AnimatePresence } from "motion/react";
import {
  RiDeleteBinLine,
  RiEdit2Line,
  RiProfileLine,
  RiLogoutBoxLine,
  RiLoginBoxLine,
} from "react-icons/ri";
import type { MyJwtPayload } from "../types/jwtPayload";
import type { Response } from "../types/response";
import type { BoardType } from "../types/Board";
import { FaAngleDown } from "react-icons/fa";
import logo from "../assets/logo-mobile.svg";
import useStore from "../store/store";
import Popups from "./popups/Popups";
import PopupBtn from "./popups/PopupBtn";
import DeleteBoardModal from "./Boards/DeleteBoardModal";
import EditBoardModal from "./Boards/EditBoardModal";
import MobileNav from "./Modals/MobileNav";
import axios from "axios";
import useGetCurrentUser from "../hooks/useGetCurrentUser";

const Navbar = () => {
  const navigate = useNavigate();
  const [isBoardPopupOpen, setIsBoardPopupOpen] = useState(false);
  const [isProfilePopupOpen, setIsProfilePopupOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditBoardModalOpen, setIsEditBoardModalOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [_jwtPayload, setJwtPayload] = useState<MyJwtPayload>();
  const setToken = useStore((s) => s.setToken);
  const token = useStore((s) => s.token);

  const queryClient = useQueryClient();
  const { data, error } = useGetCurrentUser();
  const setUser = useStore((s) => s.setUser);
  // * UPDATE GLOBAL STATE USER
  setUser(data?.results);

  // * BOARDS DATA IN CACHE
  const boards = queryClient.getQueryData<Response<BoardType[]>>(["boards"]);

  // * UNAUTHORIZE ERROR
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401 || error.response?.status === 404) {
      localStorage.removeItem("kanban_token");
      queryClient.clear();
      navigate("/login", { replace: true });
    }
  }

  // * MODAL HANDLERS
  const onOpenDeleteModal = () => {
    if (!token) {
      return navigate("/login", {
        state: encodeURIComponent("You should login first"),
      });
    }

    if (boards?.count === 0) return;

    setIsDeleteModalOpen(true);
  };

  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  // ****
  const onOpenEditBoardModal = () => {
    if (!token) {
      return navigate("/login", {
        state: encodeURIComponent("You should login first"),
      });
    }

    if (boards?.count === 0) return;

    setIsEditBoardModalOpen(true);
  };

  const onCloseEditBoardModal = () => {
    setIsEditBoardModalOpen(false);
  };

  // ****
  const onOpenMobileNav = () => {
    setIsMobileNavOpen(true);
  };

  const onCloseMobileNav = () => {
    setIsMobileNavOpen(false);
  };
  // * END OF MODAL HANDLERS

  // * POPUP HANDLERS
  const onOpenBoardPopup = () => {
    setIsBoardPopupOpen(true);
  };

  const onCloseBoardPopup = () => {
    setIsBoardPopupOpen(false);
  };

  // ****
  const onOpenProfilePopup = () => {
    setIsProfilePopupOpen(true);
  };

  const onCloseProfilePopup = () => {
    setIsProfilePopupOpen(false);
  };
  // * END OF POPUPS MODAL

  // * LOGOUT USER
  const logout = () => {
    setToken(null);
    localStorage.removeItem("kanban_token");
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  const onProfileNavigate = () => {
    if (!token) {
      return navigate("/login", {
        state: encodeURIComponent("You should login first"),
      });
    }
    return navigate("/profile");
  };

  useEffect(() => {
    if (token) {
      const payload = jwtDecode<MyJwtPayload>(token);
      setJwtPayload(payload);
    } else {
      setJwtPayload(undefined);
    }
  }, [token]);

  return (
    <header className="bg-WHITE dark:bg-DARK_GREY">
      <AnimatePresence>
        {isDeleteModalOpen && (
          <DeleteBoardModal
            key="modal"
            isOpen={isDeleteModalOpen}
            closeModal={onCloseDeleteModal}
          />
        )}
      </AnimatePresence>

      <nav className="flex items-center justify-between px-4 py-5  h-[100%]">
        <div className="flex items-center space-x-2 md:space-x-0">
          <img className="md:hidden" src={logo} />
          <h1 className="text-lg md:text-[20px] lg:text-2xl font-bold text-BLACK dark:text-WHITE">
            Platform Launch
          </h1>
          <button
            onClick={onOpenMobileNav}
            className="md:hidden p-1 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
          >
            <FaChevronDown className="h-5 w-5 text-MAIN_PURPLE group-focus:text-WHITE" />
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <button
              onClick={onOpenProfilePopup}
              className="flex items-center cursor-pointer shadow-md py-1 px-2 border border-LINE_LIGHT dark:border-LINE_GREY rounded-lg md:space-x-1 focus:outline-none"
            >
              {data?.results?.imageUrl ? (
                <img
                  className="object-cover rounded-full w-8 h-8"
                  src={data?.results?.imageUrl}
                  alt="avatar"
                />
              ) : (
                <FaUserCircle className="w-8 h-8 text-MEDIUM_GREY" />
              )}
              <p className="text-BG_DARK dark:text-BG_LIGHT ">
                {data?.results.firstName[0]} {data?.results.lastName[0]}
              </p>
              <div className="text-BLACK dark:text-WHITE">
                <FaAngleDown />
              </div>
            </button>

            {/* PROFILE POPUP */}
            <AnimatePresence>
              {isProfilePopupOpen && (
                <div className="absolute z-20 right-0 top-[30px]">
                  <Popups onClose={onCloseProfilePopup}>
                    <PopupBtn
                      className="text-MEDIUM_GREY"
                      onClick={onProfileNavigate}
                    >
                      <RiProfileLine />
                      <span>Profile</span>
                    </PopupBtn>
                    {token ? (
                      <PopupBtn className="text-RED" onClick={logout}>
                        <RiLogoutBoxLine />
                        <span>Logout</span>
                      </PopupBtn>
                    ) : (
                      <PopupBtn
                        className="flex items-center space-x-2 text-MAIN_PURPLE"
                        onClick={() => navigate("/login")}
                      >
                        <RiLoginBoxLine />
                        <span>Login</span>
                      </PopupBtn>
                    )}
                  </Popups>
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={onOpenBoardPopup}
              className="p-1 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
            >
              <SlOptionsVertical className=" text-MEDIUM_GREY group-hover:text-WHITE group-focus:text-WHITE" />
            </button>

            {/* POPUP MODAL */}
            <AnimatePresence>
              {isBoardPopupOpen && (
                <div className="absolute z-20 right-0 top-[30px]">
                  <Popups onClose={onCloseBoardPopup}>
                    <PopupBtn
                      className="text-MEDIUM_GREY"
                      onClick={onOpenEditBoardModal}
                    >
                      <RiEdit2Line />
                      <span>Edit Board</span>
                    </PopupBtn>
                    <PopupBtn
                      className=" text-RED "
                      onClick={onOpenDeleteModal}
                    >
                      <RiDeleteBinLine />
                      <span>Delete Board</span>
                    </PopupBtn>
                  </Popups>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* EDIT BOARD MODAL */}
      <AnimatePresence>
        {isEditBoardModalOpen && (
          <EditBoardModal
            isOpen={isEditBoardModalOpen}
            onClose={onCloseEditBoardModal}
          />
        )}
      </AnimatePresence>

      {/* MOBILE NAV MODAL */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <MobileNav isOpen={isMobileNavOpen} onClose={onCloseMobileNav} />
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
