import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const LoadingSkeleton = () => {
  return (
    <div>
      <Swiper modules={[Navigation]} spaceBetween={12} slidesPerView="auto">
        {[...Array(2)].map((item) => (
          <SwiperSlide key={item} className="!w-auto">
            <div className="w-[288px] animate-pulse space-y-3">
              {[...Array(6)].map((item) => (
                <div
                  key={item}
                  className="block w-full rounded-lg h-[96px]  bg-LINE_LIGHT dark:bg-DARK_GREY "
                ></div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LoadingSkeleton;
