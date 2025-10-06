import { useState } from "react";
import styled from "@emotion/styled";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Title from "./Testimonials/Title";
import Image from "./FrequentlyQuestions/Answer/Image";
import Testimonial from "./Testimonials/Testimonial";
import { motion } from "framer-motion";

export default function Testimonials() {
  const [current, setCurrent] = useState(2);
  const previous = current - 1;
  const next = current + 1;

  const Div = styled.div`
    width: ${({ itemId }) => (itemId === current ? "600px" : "350px")};
    height: ${({ itemId }) => (itemId === current ? "395px" : "290px")};
    padding: ${({ itemId }) => (itemId === current ? "30px" : "10px 30px")};
    display: ${({ itemId }) =>
      itemId === previous || itemId === current || itemId === next
        ? ""
        : "none"};
  `;

  const items = [
    {
      name: "Sarah",
      text: "“Thank you. I found FINCAR service to be prompt and accurate...",
      img: "/img/Testimonials/user1.png",
      id: 1,
    },
    {
      name: "Tony",
      text: "“I had the best experience with the car leasing calculator returns a simple monthly payment based on four easy inputs including an input for the residual value of the car at the end of the term. Thanks”",
      img: "/img/Testimonials/user2.png",
      id: 2,
    },
    {
      name: "Jon",
      text: "“Amazing! I use the fantastic Novated Lease Calculator and also I can download the Novated Leasing Made Easy guide. Thank you”",
      img: "/img/Testimonials/user3.png",
      id: 3,
    },
    {
      name: "Alex",
      text: "“I'm happy with FinCar, I realized that a vehicle’s price is out in the car yard... ",
      img: "/img/Testimonials/user4.png",
      id: 4,
    },
  ];

  return (
    <>
      <div className="bg-brandSlate py-60px lg:py-90px xl:py-90px 2xl:py-90px w-full ">
        <div className="">
          <div className="mb-38px smm:mx-30px sm:mx-30px md:mx-30px">
            <Title />
          </div>
          <div className="flex  items-center justify-center  mb-38px lg:mb-41px xl:mb-41px 2xl:mb-41px">
            {items.map((item, index) => (
              <div className="">
                <Div
                  key={index}
                  itemId={item.id}
                  className="p-30px bg-white rounded shadow-light  mx-4 hidden lg:block xl:block 2xl:block"
                >
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0.2, x: 50 }}
                    animate={{
                      opacity:
                        item.id === current ||
                        item.id === previous ||
                        item.id === next
                          ? 1
                          : 0,
                      x:
                        item.id === current ||
                        item.id === previous ||
                        item.id === next
                          ? 0
                          : 0,
                    }}
                    transition={{ duration: 1.5 }}
                  >
                    <div className="justify-center items-center inline-flex mb-20px">
                      <Image
                        src={item.img}
                        current={current}
                        itemId={item.id}
                        previous={previous}
                        next={next}
                      />
                    </div>
                    <div>
                      <Testimonial
                        previous={previous}
                        next={next}
                        itemId={item.id}
                        current={current}
                      >
                        {item.text}
                      </Testimonial>
                      <motion.h3
                        className=" text-center text-zinc-500 text-base
                       font-normal font-roboto mt-20px"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                      >
                        - {item.name}
                      </motion.h3>
                    </div>
                  </motion.div>
                </Div>
                <motion.div
                  key={index}
                  itemId={item.id}
                  className={` px-10px  ${
                    item.id === current ? "" : "hidden"
                  }  flex lg:hidden xl:hidden 2xl:hidden`}
                  // initial={{ opacity: 0.2 }}
                  // animate={{
                  //   opacity: item.id === current ? 1 : 0
                  // }}
                  // transition={{ duration: 1 }}
                >
                  <div className="flex flex-col items-center p-30px w-full bg-white rounded shadow-light">
                    <div className="justify-center items-center inline-flex mb-20px">
                      <motion.img
                        src={item.img}
                        className="w-[100px] h-[100px] rounded-full border-2 border-white "
                        initial={{ opacity: 0.2 }}
                        animate={{
                          opacity: item.id === current ? 1 : 0,
                        }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div>
                      <Testimonial
                        previous={previous}
                        next={next}
                        itemId={item.id}
                        current={current}
                      >
                        {item.text}
                      </Testimonial>
                      <motion.h3
                        className=" text-center text-zinc-500 text-base
                       font-normal font-roboto mt-20px"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: item.id === current ? 1 : 0 }}
                        transition={{ duration: 1 }}
                      >
                        - {item.name}
                      </motion.h3>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center space-x-4 ">
            {items.map((item, index) => (
              <div
                key={index}
                onClick={() => setCurrent(item.id)}
                className={` rounded-full cursor-pointer ${
                  current === item.id
                    ? "w-20px h-20px bg-brandBlue rounded-full border border-white"
                    : "w-14px h-14px bg-brandBlue-100 rounded-full border border-slate-900 border-opacity-10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
