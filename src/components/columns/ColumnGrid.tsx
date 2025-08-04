import { useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Column from "./Column";
import AddColumn from "./AddColumn";
import AddColumnModal from "./AddColumnModal";
import useGetAllColumns from "../../hooks/useGetAllColumns";
import DeleteColumnModal from "./DeleteColumnModal";
import AddTaskModal from "../Tasks/AddTaskModal";
import ViewTaskModal from "../Tasks/ViewTaskModal";
import DeleteTaskModal from "../Tasks/DeleteTaskModal";
import EditTaskModal from "../Tasks/EditTaskModal";

const ColumnGrid = () => {
  const { id } = useParams();
  const { data } = useGetAllColumns(id);
  const [selectedColumnId, setSelectedColumnId] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState("");
  const [isViewTaskModalOpen, setIsViewTaskModalOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isAddColumnModelOpen, setIsAddColumnModelOpen] = useState(false);
  const [isDeleteColumnModalOpen, setIsDeleteColumnModalOpen] = useState(false);
  const [isDeleteTaskModalOpen, setIsDeleteTaskModalOpen] = useState(false);
  const [isEditTaskModalOpen, setIsEditTaskModalOpen] = useState(false);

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

  return (
    <>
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

      {/* ADD TASK MODAL  */}
      {isAddTaskModalOpen && (
        <AddTaskModal
          selectedColumn={selectedColumnId}
          isOpen={isAddTaskModalOpen}
          onClose={onCloseAddTaskModal}
        />
      )}

      {/* ADD VIEW TASK MODAL*/}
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

      {/* ADD COLUMN MODAL  */}
      {isAddColumnModelOpen && (
        <AddColumnModal
          isOpen={isAddColumnModelOpen}
          onClose={onCloseAddColumnModal}
        />
      )}

      {/* DELETE COLUMN MODAL */}
      {isDeleteColumnModalOpen && (
        <DeleteColumnModal
          selectedColumn={selectedColumnId}
          isOpen={isDeleteColumnModalOpen}
          onClose={onCloseDeleteColumnModal}
        />
      )}

      {/* DELETE TASK MODAL */}
      {isDeleteTaskModalOpen && (
        <DeleteTaskModal
          selectedTaskId={selectedTaskId}
          selectedColumnId={selectedColumnId}
          isOpen={isDeleteTaskModalOpen}
          onClose={onCloseDeleteTaskModal}
        />
      )}

      {/* EDIT TASK MODAL*/}
      {isEditTaskModalOpen && (
        <EditTaskModal
          selectedTaskId={selectedTaskId}
          selectedColumnId={selectedColumnId}
          isOpen={isEditTaskModalOpen}
          onClose={onCloseEditTaskModal}
        />
      )}
    </>
  );
};

export default ColumnGrid;
