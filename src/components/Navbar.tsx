import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { SlOptionsVertical } from "react-icons/sl";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo-mobile.svg";
import useStore from "../store/store";
import useGetCurrentUser from "../hooks/useGetCurrentUser";
import Popups from "./popups/Popups";
import PopupBtn from "./popups/PopupBtn";
import DeleteBoardModal from "./Boards/DeleteBoardModal";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // * FETCH CURRENT USER -> SAVE TO GLOBAL STATE
  const { data, error } = useGetCurrentUser();
  const setUser = useStore((s) => s.setUser);
  const setToken = useStore((s) => s.setToken);
  setUser(data?.results);

  const queryClient = useQueryClient();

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

  // * LOGOUT USER
  const logout = () => {
    setToken(null);
    localStorage.removeItem("kanban_token");
    queryClient.clear();
    navigate("/login", { replace: true });
  };

  // * UNAUTHORIZE ERROR
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      queryClient.clear();
      navigate("/login", { replace: true });
    }
  }

  return (
    <header className="bg-WHITE dark:bg-DARK_GREY">
      {isDeleteModalOpen && (
        <DeleteBoardModal
          isOpen={isDeleteModalOpen}
          closeModal={closeDeleteModal}
        />
      )}
      <nav className="flex items-center justify-between px-4 py-5  h-[100%]">
        <div className="flex items-center space-x-4 md:space-x-0">
          <img className="md:hidden" src={logo} />
          <h1 className="text-lg md:text-[20px] lg:text-2xl font-bold text-BLACK dark:text-WHITE">
            Platform Launch
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <Link
            to="/profile"
            className="flex items-center cursor-pointer md:space-x-2"
          >
            {data?.results.imageUrl ? (
              <img
                className="object-cover rounded-full w-7 h-7"
                src={data.results.imageUrl}
                alt="avatar"
              />
            ) : (
              <FaUserCircle className="w-7 h-7 text-MEDIUM_GREY" />
            )}
            <p className="hidden text-sm font-semibold md:block text-BLACK dark:text-WHITE">
              {data?.results?.firstName} {data?.results?.lastName}
            </p>
          </Link>
          <div className="relative">
            <button
              onClick={openPopup}
              className="p-2 rounded-lg hover:bg-MAIN_PURPLE hover:bg-opacity-50 focus:outline-none focus:bg-MAIN_PURPLE group"
            >
              <SlOptionsVertical className=" text-MEDIUM_GREY group-hover:text-WHITE group-focus:text-WHITE" />
            </button>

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
    </header>
  );
};

export default Navbar;
