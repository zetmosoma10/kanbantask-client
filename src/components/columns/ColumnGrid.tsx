import { useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Column from "./Column";
import AddColumn from "./AddColumn";
import AddColumnModal from "./AddColumnModal";
import useGetAllColumns from "../../hooks/useGetAllColumns";
import DeleteColumnModal from "./DeleteColumnModal";

const ColumnGrid = () => {
  const { id } = useParams();
  const { data } = useGetAllColumns(id);
  const [selectedColumn, setSelectedColumn] = useState("");
  const [isAddColumnModelOpen, setIsAddColumnModelOpen] = useState(false);
  const [isDeleteColumnModalOpen, setIsDeleteColumnModalOpen] = useState(false);

  const onSelectedColumn = (id: string) => {
    setSelectedColumn(id);
  };

  // * MODALS HANDLERS
  const onAddColumnModalOpen = () => {
    setIsAddColumnModelOpen(true);
  };

  const onAddColumnModalClose = () => {
    setIsAddColumnModelOpen(false);
  };

  const onDeleteColumnModalOpen = () => {
    setIsDeleteColumnModalOpen(true);
  };

  const onDeleteColumnModalClose = () => {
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
              onDeleteColumnModalOpen={onDeleteColumnModalOpen}
            />
          </SwiperSlide>
        ))}
        <SwiperSlide className="!w-auto">
          <AddColumn onOpenModal={onAddColumnModalOpen} />
        </SwiperSlide>
      </Swiper>

      {/* ADD COLUMN MODAL  */}
      {isAddColumnModelOpen && (
        <AddColumnModal
          isOpen={isAddColumnModelOpen}
          onClose={onAddColumnModalClose}
        />
      )}

      {/* DELETE COLUMN MODAL */}
      {isDeleteColumnModalOpen && (
        <DeleteColumnModal
          selectedColumn={selectedColumn}
          isOpen={isDeleteColumnModalOpen}
          onClose={onDeleteColumnModalClose}
        />
      )}
    </>
  );
};

export default ColumnGrid;
