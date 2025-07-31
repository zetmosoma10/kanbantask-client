import { useState } from "react";
import { useParams } from "react-router-dom";
import { SlOptionsVertical } from "react-icons/sl";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo-mobile.svg";
import useStore from "../store/store";
import useGetCurrentUser from "../hooks/useGetCurrentUser";
import Popups from "./popups/Popups";
import PopupBtn from "./popups/PopupBtn";
import DeleteBoardModal from "./Boards/DeleteBoardModal";

const Navbar = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { id } = useParams();
  // * FETCH CURRENT USER -> SAVE TO GLOBAL STATE
  const { data } = useGetCurrentUser();
  const setUser = useStore((s) => s.setUser);
  setUser(data?.results);

  // * MODAL HANDLERS
  const openDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  // * POPUP HANDLERS
  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <header className="bg-WHITE dark:bg-DARK_GREY">
      {isDeleteModalOpen && (
        <DeleteBoardModal
          boardId={id}
          isOpen={isDeleteModalOpen}
          closeModal={closeDeleteModal}
        />
      )}
      <nav className="flex items-center justify-between px-4 py-5 lg:pt-8 lg:pb-9">
        <div className="flex items-center space-x-4 md:space-x-0">
          <img className="md:hidden" src={logo} />
          <h1 className="text-lg md:text-[20px] lg:text-2xl font-bold text-BLACK dark:text-WHITE">
            Platform Launch
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center cursor-pointer md:space-x-2">
            <FaUserCircle className="w-7 h-7 text-MEDIUM_GREY" />
            <p className="hidden text-sm font-semibold md:block text-BLACK dark:text-WHITE">
              {data?.results?.firstName} {data?.results?.lastName}
            </p>
          </div>
          <div className="relative">
            <SlOptionsVertical
              onClick={openPopup}
              className="cursor-pointer text-MEDIUM_GREY hover:text-MAIN_PURPLE"
            />

            {/* POPUP MODAL */}
            {isPopupOpen && (
              <div className="absolute z-20 right-0 top-[30px]">
                <Popups onClose={closePopup}>
                  <PopupBtn
                    className="text-MEDIUM_GREY"
                    onClick={() => console.log("clicked")}
                  >
                    Edit Board
                  </PopupBtn>
                  <PopupBtn className="text-RED" onClick={openDeleteModal}>
                    Delete Board
                  </PopupBtn>
                </Popups>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
