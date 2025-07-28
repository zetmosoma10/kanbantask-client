import { Swiper, SwiperSlide } from "swiper/react";
import Column from "./Column";
import { Navigation } from "swiper/modules";

const items = [1, 2, 3, 4, 5];

const ColumnGrid = () => {
  return (
    <Swiper modules={[Navigation]} spaceBetween={12} slidesPerView="auto">
      {items.map((column) => (
        <SwiperSlide className="!w-auto" key={column}>
          {/* <Column /> */}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ColumnGrid;
