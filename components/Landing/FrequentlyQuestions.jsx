import Title from "./FrequentlyQuestions/Title";
import Question from "./FrequentlyQuestions/Question";
import { useState } from "react";
import Image from "@/components/Common/NextImage";
import EmbeddedVideo from "../Common/EmbeddedVideo";

const questions = [
  {
    question: "Who is Fincar?",
    answer:
      "Fincar has been offering novated car leases to Australians since 2008 and rather than just punch out the numbers like the big guys, we explain how it works, what the benefits are, the advantages and disadvantages and whether it’s worth it in your particular situation. So whether you’re just trying to find out what is a novated lease, or you’d have a specific question about ATO prescribed residual values, one of our friendly consultants can answer that straight away. And, if it looks like it’s going to work, we’ll get you the best novated lease interest rates from Australia’s top lenders.",
    image: "/img/Logo/Logo.png",
  },
  {
    question: "How does a novated lease work?",
    answer:
      "Watch our video to see how a novated lease works and how it saves money for Australian employees!",
    // image: "/img/Questions/image 16.png",
    link: "https://www.youtube.com/watch?v=q53iBPMKk04",
    video: "https://www.youtube.com/watch?v=q53iBPMKk04",
  },
  {
    question: "What’s the interest rate for a novated lease?",
    answer:
      "Novated lease interest rates vary depending on the applicant and whether the car is a new or used car.  Fincar has a relationship with car finance companies across Australia so we can tender to our panel of lenders to get you the very best deal",
  },
  {
    question: "Where is Fincar based and how can I contact you?",
    answer:
      "We are a privately owned company with offices in Sydney NSW.  You’re welcome to call us at any time on 1300 346 227 or better still visit us in person at 9 Help Street, Chatswood.",
  },
];

function FrequentlyQuestions() {
  const [currentQuestion, setCurrentQuestion] = useState([]);

  return (
    <div className="bg-brandWhite w-full">
      <div className="py-60px lg:py-90px xl:py-90px 2xl:py-90px  container">
        <Title />
        <div className=" bg-white flex flex-col justify-start items-start mt-38px">
          <div className="flex flex-col w-full space-y-5">
            {questions.map((question, index) => (
              <div key={index} className="">
                <Question
                  handleIsOpen={() => {
                    let newArray = [...currentQuestion];
                    newArray[index] = true;
                    setCurrentQuestion(newArray);
                  }}
                  handleIsClose={() => {
                    let newArray = [...currentQuestion];
                    newArray[index] = false;
                    setCurrentQuestion(newArray);
                  }}
                  currentQuestion={currentQuestion}
                  className="w-full cursor-pointer leading-24px tracking-0.5"
                  index={index}
                >
                  {question.question}
                </Question>
                <div
                  className={`flex flex-col gap-20px py-20px px-10px ${
                    currentQuestion[index] ? "" : "hidden"
                  }`}
                >
                  <div className=" flex flex-col justify-center items-start gap-20px lg:flex-row lg:justify-between lg:items-start ">
                    <p className="text-15px text-brandZinc-500 leading-20px tracking-0.25">
                      {question.answer}
                    </p>
                    {question?.image && (
                      <div className="w-full lg:w-fit flex justify-center items-center ">
                        <Image
                          src={question?.image}
                          className="max-w-[200px]"
                          width="200"
                          height="200"
                          alt="novated-lease"
                        />
                      </div>
                    )}
                    {question?.video && (
                      <div className="w-full lg:w-fit flex justify-center items-center ">
                        <div className="w-[400px]">
                          <EmbeddedVideo src={question.video} />
                        </div>
                      </div>
                    )}
                  </div>
                  {question?.link && (
                    <p className="text-brandZinc-500 text-15px flex flex-col gap-10px lg:flex-row xl:flex-row 2xl:flex-row">
                      For support please click on this link:
                      <a
                        href={question.link}
                        className="text-brandBlue text-12px font-semibold  cursor-pointer flex justify-start items-center"
                        target={`_blank`}
                      >
                        Novated Leasing Videos
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FrequentlyQuestions;
