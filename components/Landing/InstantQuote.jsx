import Button from "./InstantQuote/Button";
import Title from "./InstantQuote/Title";
import styles from "./InstantQuote/InstantQuote.module.css";
import getBackgroundImage from "@/src/func/getBackgroundImage";
import { getImageProps } from "next/image";
import { useEffect, useState } from "react";

function InstantQuote() {
  const [windowWidth, setWindowWidth] = useState();

  const backGroundUrl1 =
  typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
      ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/Background/InstantQuote.png`
      : `/img/Background/InstantQuote.png`;
  const backGroundUrl2 =
    typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
      ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/Background/InstantQuoteMobile.png`
      : `/img/Background/InstantQuoteMobile.png`;

  const {
    props: { srcSet },
  } = getImageProps({
    alt: "novated-lease",
    width: "409",
    height: "326",
    src: backGroundUrl1,
  });
  const {
    props: { srcSet2 },
  } = getImageProps({
    alt: "novated-lease",
    width: "409",
    height: "326",
    src: backGroundUrl2,
  });
  const backgroundImageDesktop = getBackgroundImage(srcSet);
  const backgroundImageMobile = getBackgroundImage(srcSet2);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    setWindowWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const backgroundImage =
    windowWidth < 640 ? backgroundImageMobile : backgroundImageDesktop;
  return (
    <div
      className={` flex justify-center items-center flex-col  w-full ${styles.backgroundImage}`}
      style={{
        backgroundImage,
      }}
    >
      <div className="flex flex-col justify-center items-center  py-60px lg:py-90px  container">
        <Title className="mb-38px" />
        <Button />
      </div>
    </div>
  );
}

export default InstantQuote;
