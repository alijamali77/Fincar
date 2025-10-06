import PlainImg from "@/components/Common/PlainImg";
import React from "react";

export default function ReactBootstrap() {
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

  const slides = items.map((item) => (
    <div key={item.id} className="flex items-center justify-center">
      <div
        className={`flex flex-col justify-center items-center shadow-Elevation rounded-8px bg-brandWhite p-30px`}
      >
        <div className="flex items-center justify-center">
          <PlainImg
            src={item.img}
            className="w-[100px] h-[100px] rounded-full border-2 border-white"
          />
        </div>
        <div>
          <p className="text-center leading-28px text-brandBlue text-22px font-semibold font-roboto">
            {item.text}
          </p>
          <p className="text-center text-brandZinc-500 text-16px tracking-0.5 leading-24px font-normal font-roboto">
            - {item.name}
          </p>
        </div>
      </div>
    </div>
  ));
  const params = {
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    spaceBetween: 30,
  };

  return (
    <>
      {/* <Swiper {...params}>
      <div>Slide 1</div>
      <div>Slide 2</div>
      <div>Slide 3</div>
      <div>Slide 4</div>
      <div>Slide 5</div>
    </Swiper> */}
    </>
  );
}
