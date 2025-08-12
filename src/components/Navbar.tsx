import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SlOptionsVertical } from "react-icons/sl";
import { FaUserCircle, FaChevronDown } from "react-icons/fa";
import logo from "../assets/logo-mobile.svg";
import useStore from "../store/store";
import Popups from "./popups/Popups";
import PopupBtn from "./popups/PopupBtn";
import DeleteBoardModal from "./Boards/DeleteBoardModal";
import EditBoardModal from "./Boards/EditBoardModal";
import MobileNav from "./Modals/MobileNav";

const Navbar = () => {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditBoardModalOpen, setIsEditBoardModalOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const setToken = useStore((s) => s.setToken);
  const user = useStore((s) => s.user);

  const queryClient = useQueryClient();

  // * MODAL HANDLERS
  const onOpenDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  // ****
  const onOpenEditBoardModal = () => {
    setIsEditBoardModalOpen(true);
  };

  const onCloseEditBoardModal = () => {
    setIsEditBoardModalOpen(false);
  };

  const onOpenMobileNav = () => {
    setIsMobileNavOpen(true);
  };

  const onCloseMobileNav = () => {
    setIsMobileNavOpen(false);
  };
  // * END OF MODAL HANDLERS

  // * POPUP HANDLERS
  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  // * LOGOUT USER
  const logout = () => {
    setToken(null);
    localStorage.removeItem("kanban_token");
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-WHITE dark:bg-DARK_GREY">
      {isDeleteModalOpen && (
        <DeleteBoardModal
          isOpen={isDeleteModalOpen}
          closeModal={onCloseDeleteModal}
        />
      )}
      <nav className="flex items-center justify-between px-4 py-5  h-[100%]">
        <div className="flex items-center space-x-2 md:space-x-0">
          <img className="md:hidden" src={logo} />
          <h1 className="text-lg md:text-[20px] lg:text-2xl font-bold text-BLACK dark:text-WHITE">
            Platform Launch
          </h1>
          <button
            onClick={onOpenMobileNav}
            className="md:hidden focus:bg-MAIN_PURPLE p-1 rounded-md group focus:outline-none"
          >
            <FaChevronDown className="h-5 w-5 text-MAIN_PURPLE group-focus:text-WHITE" />
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <Link
            to="/profile"
            className="flex items-center cursor-pointer md:space-x-1"
          >
            {user?.imageUrl ? (
              <img
                className="object-cover rounded-full w-7 h-7"
                src={user?.imageUrl}
                alt="avatar"
              />
            ) : (
              <FaUserCircle className="w-7 h-7 text-MEDIUM_GREY" />
            )}
            <p className="hidden text-sm font-semibold md:block text-BLACK dark:text-WHITE">
              {user?.firstName} {user?.lastName}
            </p>
          </Link>
          <div className="relative">
            <button
              onClick={openPopup}
              className="p-1 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
            >
              <SlOptionsVertical className=" text-MEDIUM_GREY group-hover:text-WHITE group-focus:text-WHITE" />
            </button>

            {/* POPUP MODAL */}
            {isPopupOpen && (
              <div className="absolute z-20 right-0 top-[30px]">
                <Popups onClose={closePopup}>
                  <PopupBtn
                    className="text-MEDIUM_GREY"
                    onClick={onOpenEditBoardModal}
                  >
                    Edit Board
                  </PopupBtn>
                  <PopupBtn className="text-RED" onClick={onOpenDeleteModal}>
                    Delete Board
                  </PopupBtn>
                </Popups>
              </div>
            )}
          </div>
          <div>
            <button
              onClick={logout}
              className="text-sm font-medium text-BLACK dark:text-WHITE hover:text-RED hover:underline focus:outline-none focus:underline focus:text-RED"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* EDIT BOARD MODAL */}
      {isEditBoardModalOpen && (
        <EditBoardModal
          isOpen={isEditBoardModalOpen}
          onClose={onCloseEditBoardModal}
        />
      )}

      {/* MOBILE NAV MODAL */}
      {isMobileNavOpen && (
        <MobileNav
          isOpen={isMobileNavOpen}
          onClose={onCloseMobileNav}
          toggleTheme={() => console.log("")}
          isDarkMode={true}
        />
      )}
    </header>
  );
};

export default Navbar;
