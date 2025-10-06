import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PlainImg from "@/components/Common/PlainImg";

function CarouselDesktop() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [beforSlide, setBeforSlide] = useState(0);
  const [afterSlide, setAfterSlide] = useState(0);

  const settingsLg = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    swipe: false,
    beforeChange: (current, next) => {
      setCurrentSlide(next);
      setBeforSlide(current);
    },
    afterChange: (current) => {
      setAfterSlide(current);
    },
    appendDots: (dots) => (
      <div className="mt-40px">
        <ul className=" flex items-center justify-center pt-40px"> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="flex items-center justify-center h-full">
        <div
          className={` rounded-full cursor-pointer ${
            i === currentSlide
              ? "w-20px h-20px bg-brandBlue rounded-full border border-white"
              : "w-14px h-14px bg-brandBlue-100 rounded-full border border-slate-900 border-opacity-10"
          }`}
        />
      </div>
    ),
  };

  useEffect(() => {
    const activeSlides = document.querySelectorAll(".slick-slide.slick-active");

    activeSlides.forEach((slide) => {
      slide.classList.remove("next-second-active-slide");
    });
    activeSlides.forEach((slide) => {
      slide.classList.remove("prev-second-active-slide");
    });
    activeSlides.forEach((slide) => {
      slide.classList.remove("first-active-slide");
    });
    activeSlides.forEach((slide) => {
      slide.classList.remove("second-active-slide");
    });

    activeSlides.forEach((slide) => {
      slide.classList.remove("third-active-slide");
    });

    //   if (currentSlide < afterSlide) {
    //     activeSlides[1].style.animation = "slideFromBottom 2s";
    //   } else {
    //     activeSlides[1].style.animation = "slideFromTop 2s";
    //   }

    if (activeSlides.length > 1) {
      if (currentSlide > afterSlide) {
        activeSlides[1].classList.add("next-second-active-slide");
      } else {
        activeSlides[1].classList.add("prev-second-active-slide");
      }
      activeSlides[0].classList.add("first-active-slide");
      activeSlides[1].classList.add("second-active-slide");
      activeSlides[2].classList.add("third-active-slide");
    }
    var screenWidth = window.innerWidth;
  }, [currentSlide]);

  const items = [
    {
      name: "Sarah",
      text: "“Thank you. I found FINCAR service to be prompt and accurate...",
      img: "/img/Testimonials/user1.png",
      id: 0,
    },
    {
      name: "Tony",
      text: "“I had the best experience with the car leasing calculator returns a simple monthly payment based on four easy inputs including an input for the residual value of the car at the end of the term. Thanks”",
      img: "/img/Testimonials/user2.png",
      id: 1,
    },
    {
      name: "Jon",
      text: "“Amazing! I use the fantastic Novated Lease Calculator and also I can download the Novated Leasing Made Easy guide. Thank you”",
      img: "/img/Testimonials/user3.png",
      id: 2,
    },
    {
      name: "Alex",
      text: "“I'm happy with FinCar, I realized that a vehicle’s price is out in the car yard... ",
      img: "/img/Testimonials/user4.png",
      id: 3,
    },
  ];

  return (
    <div>
      <Slider {...settingsLg}>
        {items.map((item) => (
          <div key={item.id}>
            <div
              className={`flex flex-col justify-center items-center shadow-Elevation rounded-8px   bg-brandWhite  p-30px  ${
                item.id === (currentSlide + 1) % 4
                  ? "w-[39vw] max-w-[600px]  h-[400px] gap-20px"
                  : "w-[23vw] max-w-[350px] h-[285px] gap-10px"
              }`}
            >
              <div className="flex items-center justify-center ">
                <PlainImg
                  src={item.img}
                  className="w-[100px] h-[100px] rounded-full border-2 border-white "
                />
              </div>
              <div
                className={`flex flex-col  ${
                  item.id === (currentSlide + 1) % 4 ? "gap-20px" : "gap-10px"
                }`}
              >
                <p className=" text-center leading-28px  text-brandBlue text-22px font-semibold font-roboto ">
                  {item.text}
                </p>
                <p
                  className=" text-center text-brandZinc-500 text-16px tracking-0.5 leading-24px
                       font-normal font-roboto "
                >
                  - {item.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default CarouselDesktop;
