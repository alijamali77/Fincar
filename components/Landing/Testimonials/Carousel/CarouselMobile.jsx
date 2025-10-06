import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "@/components/Common/NextImage";

function CarouselMobile({ testimonials }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [beforeSlide, setBeforeSlide] = useState(0);

  const settingsMd = {
    centerMode: false,
    dots: true,
    infinite: true,
    centerPadding: "60px",
    className: "center",
    swipeToSlide: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (current, next) => {
      setCurrentSlide(next);
      setBeforeSlide(current);
    },
    appendDots: (dots) => (
      <div className="">
        <ul className="flex items-center justify-center">{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="flex items-center justify-center h-full">
        <div
          className={`rounded-full cursor-pointer ${
            i === currentSlide
              ? "w-20px h-20px bg-brandBlue rounded-full border border-white"
              : "w-14px h-14px bg-brandBlue-100 rounded-full border border-slate-900 border-opacity-10"
          }`}
        />
      </div>
    ),
  };

  useEffect(() => {
    const activeSlides = document.querySelectorAll(
      ".slick-slide.slick-current"
    );

    activeSlides.forEach((slide) => {
      slide.classList.remove(
        "next-mobile-active-slide",
        "prev-mobile-active-slide",
        "mobile-active-slide"
      );
    });

    if (activeSlides.length === 2) {
      const targetClass =
        currentSlide > beforeSlide
          ? "next-mobile-active-slide"
          : "prev-mobile-active-slide";

      activeSlides[1].classList.add(targetClass, "mobile-active-slide");
    }
  }, [currentSlide, beforeSlide]);

  return (
    <div>
      <Slider {...settingsMd}>
        {testimonials?.map((item) => (
          <div key={item.id} className="flex items-center justify-center">
            <div className="flex flex-col shadow-Elevation rounded-8px items-center gap-10px w-[82vw] min-h-[300px] max-h-[480px] smm:h-[480px] smd:h-[440px] sm:h-[300px] justify-center bg-brandWhite p-20px">
              <div className="flex items-center justify-center">
                <Image
                  src={item.avatar}
                  className="w-[100px] h-[100px] rounded-full border-2 border-white"
                  width="100"
                  height="100"
                  alt={`${item.username}`}
                />
              </div>
              <div className="gap-20px">
                <p className="text-center leading-28px text-brandBlue text-22px font-semibold font-roboto">
                  {item.comment}
                </p>
                <p className="text-center text-brandZinc-500 text-16px tracking-0.5 leading-24px lg:mt-20px smm:mt-10px font-normal font-roboto">
                  - {item.username}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default CarouselMobile;
