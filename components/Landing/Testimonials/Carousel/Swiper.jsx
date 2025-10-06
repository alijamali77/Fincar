import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// Import required modules
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import NextImage from "@/components/Common/NextImage";

export default function App({ testimonials }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef(null);


  return (
    <>
      <Swiper
        ref={swiperRef}
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={false}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 0,
          modifier: 0,
          slideShadows: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[EffectCoverflow, Pagination]}
        freeMode={true}
        className="mySwiper"
        spaceBetween={0}
        loop={true}
        // breakpoints={{
        //   0: {
        //     slidesPerView: 1,
        //   },
        //   1024: {
        //     slidesPerView: 3,
        //   },
        // }}
        onSlideChange={(swiper) => {
          setCurrentSlide(swiper.realIndex);
        }}
      >
        {testimonials?.length !== 0 ? testimonials?.map((item, index) => (
          <SwiperSlide
            key={item.id}
            className="flex items-center justify-center"
          >
            <div
              className={`flex flex-col justify-center items-center shadow-Elevation rounded-8px bg-brandWhite p-30px ${
                item.id - 1 === (currentSlide + 1) % 4
                  ? "w-full h-auto gap-10px lg:w-[39vw] lg:max-w-[600px] lg:h-[420px] xl:h-[400px] lg:gap-10px xl:gap-20px"
                  : "w-full h-auto lg:w-[23vw] lg:max-w-[350px] lg:h-[285px] gap-10px"
              }`}
            >
              <div className="flex items-center justify-center">
                <NextImage
                  src={item.avatar}
                  className="w-[100px] h-[100px] rounded-full border-2 border-white"
                  width="100"
                  height="100"
                  alt={`${item.username}`}
                />
              </div>
              <div>
                <p
                  className={`text-center leading-28px text-brandBlue text-22px font-semibold font-roboto ${
                    index === (currentSlide + 1) % 4
                      ? "block"
                      : "block lg:overflow-hidden"
                  }`}
                >
                  {item.comment}
                </p>
                <p className="lg:mt-10px xl:mt-20px text-center text-brandZinc-500 text-16px tracking-0.5 leading-24px font-normal font-roboto">
                  - {item.username}
                </p>
              </div>
            </div>
          </SwiperSlide>
        )) : null}
      </Swiper>
    </>
  );
}
