import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { AnimatePresence } from "motion/react";
import { useQueryClient } from "@tanstack/react-query";
import type { Response } from "../../types/response";
import type { BoardResponseType } from "../../types/boardType";
import Column from "./Column";
import AddColumn from "./AddColumn";
import AddColumnModal from "./AddColumnModal";
import useGetAllColumns from "../../hooks/useGetAllColumns";
import DeleteColumnModal from "./DeleteColumnModal";
import AddTaskModal from "../Tasks/AddTaskModal";
import ViewTaskModal from "../Tasks/ViewTaskModal";
import DeleteTaskModal from "../Tasks/DeleteTaskModal";
import EditTaskModal from "../Tasks/EditTaskModal";
import axios from "axios";
import LoadingSkeleton from "../LoadingSkeleton";

const ColumnGrid = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useGetAllColumns(id);
  const [selectedColumnId, setSelectedColumnId] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState("");
  const [isViewTaskModalOpen, setIsViewTaskModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isAddColumnModelOpen, setIsAddColumnModelOpen] = useState(false);
  const [isDeleteColumnModalOpen, setIsDeleteColumnModalOpen] = useState(false);
  const [isDeleteTaskModalOpen, setIsDeleteTaskModalOpen] = useState(false);
  const [isEditTaskModalOpen, setIsEditTaskModalOpen] = useState(false);

  // * BOARD DATA IN CACHE
  const boards = queryClient.getQueryData<Response<BoardResponseType[]>>([
    "boards",
  ]);

  // * REDIRECT USER IN ERROR
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      queryClient.clear();
      navigate("/login", { replace: true });
    } else if (error.response?.status === 404) {
      navigate("/Not-found-page", { replace: true });
    }
  }

  const onSelectedColumn = (id: string) => {
    setSelectedColumnId(id);
  };

  const onSelectedTask = (id: string) => {
    setSelectedTaskId(id);
  };

  // * MODALS HANDLERS
  const onOpenViewTaskModal = () => {
    setIsViewTaskModalOpen(true);
  };

  const onCloseViewTaskModal = () => {
    setIsViewTaskModalOpen(false);
  };

  // ****
  const onOpenAddTaskModal = () => {
    setIsAddTaskModalOpen(true);
  };

  const onCloseAddTaskModal = () => {
    setIsAddTaskModalOpen(false);
  };

  // ****
  const onOpenAddColumnModal = () => {
    setIsAddColumnModelOpen(true);
  };

  const onCloseAddColumnModal = () => {
    setIsAddColumnModelOpen(false);
  };

  // ****
  const onOpenDeleteColumnModal = () => {
    setIsDeleteColumnModalOpen(true);
  };

  const onCloseDeleteColumnModal = () => {
    setIsDeleteColumnModalOpen(false);
  };
  // ****
  const onOpenDeleteTaskModal = () => {
    setIsDeleteTaskModalOpen(true);
  };

  const onCloseDeleteTaskModal = () => {
    setIsDeleteTaskModalOpen(false);
  };
  // ****
  const onOpenEditTaskModal = () => {
    setIsEditTaskModalOpen(true);
  };

  const onCloseEditTaskModal = () => {
    setIsEditTaskModalOpen(false);
  };
  // * END OF MODALS HANDLERS

  // * LOADING SKELETON
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <>
      {boards?.count !== 0 && (
        <Swiper modules={[Navigation]} spaceBetween={12} slidesPerView="auto">
          {data?.results.map((column) => (
            <SwiperSlide className="!w-auto" key={column._id}>
              <Column
                column={column}
                onSelectedColumn={onSelectedColumn}
                onSelectedTask={onSelectedTask}
                onOpenViewTaskModal={onOpenViewTaskModal}
                onOpenDeleteColumnModal={onOpenDeleteColumnModal}
                onOpenAddTaskModal={onOpenAddTaskModal}
              />
            </SwiperSlide>
          ))}
          <SwiperSlide className="!w-auto">
            <AddColumn onOpenModal={onOpenAddColumnModal} />
          </SwiperSlide>
        </Swiper>
      )}

      {/* ADD TASK MODAL  */}
      <AnimatePresence>
        {isAddTaskModalOpen && (
          <AddTaskModal
            selectedColumn={selectedColumnId}
            isOpen={isAddTaskModalOpen}
            onClose={onCloseAddTaskModal}
          />
        )}
      </AnimatePresence>

      {/* ADD VIEW TASK MODAL*/}
      <AnimatePresence>
        {isViewTaskModalOpen && (
          <ViewTaskModal
            isOpen={isViewTaskModalOpen}
            onClose={onCloseViewTaskModal}
            selectedColumn={selectedColumnId}
            selectedTaskId={selectedTaskId}
            onOpenEditTaskModal={onOpenEditTaskModal}
            onOpenDeleteTaskModal={onOpenDeleteTaskModal}
          />
        )}
      </AnimatePresence>

      {/* ADD COLUMN MODAL  */}
      <AnimatePresence>
        {isAddColumnModelOpen && (
          <AddColumnModal
            isOpen={isAddColumnModelOpen}
            onClose={onCloseAddColumnModal}
          />
        )}
      </AnimatePresence>

      {/* DELETE COLUMN MODAL */}
      <AnimatePresence>
        {isDeleteColumnModalOpen && (
          <DeleteColumnModal
            selectedColumn={selectedColumnId}
            isOpen={isDeleteColumnModalOpen}
            onClose={onCloseDeleteColumnModal}
          />
        )}
      </AnimatePresence>

      {/* DELETE TASK MODAL */}
      <AnimatePresence>
        {isDeleteTaskModalOpen && (
          <DeleteTaskModal
            selectedTaskId={selectedTaskId}
            selectedColumnId={selectedColumnId}
            isOpen={isDeleteTaskModalOpen}
            onClose={onCloseDeleteTaskModal}
          />
        )}
      </AnimatePresence>

      {/* EDIT TASK MODAL*/}
      <AnimatePresence>
        {isEditTaskModalOpen && (
          <EditTaskModal
            selectedTaskId={selectedTaskId}
            selectedColumnId={selectedColumnId}
            isOpen={isEditTaskModalOpen}
            onClose={onCloseEditTaskModal}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ColumnGrid;
