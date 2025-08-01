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

const ColumnGrid = () => {
  const { id } = useParams();
  const { data } = useGetAllColumns(id);
  const [selectedColumn, setSelectedColumn] = useState("");
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isAddColumnModelOpen, setIsAddColumnModelOpen] = useState(false);
  const [isDeleteColumnModalOpen, setIsDeleteColumnModalOpen] = useState(false);

  const onSelectedColumn = (id: string) => {
    setSelectedColumn(id);
  };

  // * MODALS HANDLERS
  const onOpenAddTaskModal = () => {
    setIsAddTaskModalOpen(true);
  };

  const onCloseAddTaskModal = () => {
    setIsAddTaskModalOpen(false);
  };

  const onOpenAddColumnModal = () => {
    setIsAddColumnModelOpen(true);
  };

  const onCloseAddColumnModal = () => {
    setIsAddColumnModelOpen(false);
  };

  const onOpenDeleteColumnModal = () => {
    setIsDeleteColumnModalOpen(true);
  };

  const onCloseDeleteColumnModal = () => {
    setIsDeleteColumnModalOpen(false);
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
          selectedColumn={selectedColumn}
          isOpen={isAddTaskModalOpen}
          onClose={onCloseAddTaskModal}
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
          selectedColumn={selectedColumn}
          isOpen={isDeleteColumnModalOpen}
          onClose={onCloseDeleteColumnModal}
        />
      )}
    </>
  );
};

export default ColumnGrid;
