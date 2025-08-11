import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const LoadingSkeleton = () => {
  return (
    <div>
      <Swiper modules={[Navigation]} spaceBetween={12} slidesPerView="auto">
        {[...Array(2)].map((_, index) => (
          <SwiperSlide key={index} className="!w-auto">
            <div className="w-[288px] space-y-3">
              {[...Array(6)].map((_, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden w-full h-[96px] rounded-lg bg-LINE_LIGHT dark:bg-DARK_GREY"
                >
                  <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/10" />
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LoadingSkeleton;
