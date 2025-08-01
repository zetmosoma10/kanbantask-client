import { useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Column from "./Column";
import AddColumn from "./AddColumn";
import AddColumnModal from "./AddColumnModal";
import useGetAllColumns from "../../hooks/useGetAllColumns";

const ColumnGrid = () => {
  const { id } = useParams();
  const { data } = useGetAllColumns(id);
  const [isModelOpen, setIsModelOpen] = useState(false);

  const onOpen = () => {
    setIsModelOpen(true);
  };

  const onClose = () => {
    setIsModelOpen(false);
  };

  return (
    <>
      <Swiper modules={[Navigation]} spaceBetween={12} slidesPerView="auto">
        {data?.results.map((column) => (
          <SwiperSlide className="!w-auto" key={column._id}>
            <Column column={column} />
          </SwiperSlide>
        ))}
        <SwiperSlide className="!w-auto">
          <AddColumn onOpenModal={onOpen} />
        </SwiperSlide>
      </Swiper>
      {isModelOpen && <AddColumnModal isOpen={isModelOpen} onClose={onClose} />}
    </>
  );
};

export default ColumnGrid;
