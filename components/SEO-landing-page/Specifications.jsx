import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import styled from "@emotion/styled";
import dynamic from "next/dynamic";
import Title2_1 from "../Common/Typography/Title2_1";
import CarDescription from "./Specifications/CarDescription";
import SpecificationTabs from "./Specifications/SpecificationTabs";

const CarDetails = dynamic(() => import("./Specifications/CarDetails"), {
  ssr: false,
});
const CarFeatures = dynamic(() => import("./Specifications/CarFeatures"), {
  ssr: false,
});
const CarEngine = dynamic(() => import("./Specifications/CarEngine"), {
  ssr: false,
});
const CarDriveTrain = dynamic(() => import("./Specifications/CarDriveTrain"), {
  ssr: false,
});
const CarFuel = dynamic(() => import("./Specifications/CarFuel"), {
  ssr: false,
});
const CarDimensions = dynamic(() => import("./Specifications/CarDimensions"), {
  ssr: false,
});
const CarTowingCapacity = dynamic(
  () => import("./Specifications/CarTowingCapacity"),
  { ssr: false }
);

import { getImageProps } from "next/image";
import getBackgroundImage from "@/src/func/getBackgroundImage";

const SpecificationsWrapper = styled.div`
  background-color: #001b3c;
`;

const BackgroundDiv = styled.div`
  background-position: 50% -13vw;
  background-size: cover;
  background-repeat: no-repeat;
  min-height: 725px;
  @media (max-width: 1630px) {
    background-position: 50% 0;
    background-size: cover;
    min-height: 725px;
  }
`;

function Specifications({ specifications, description }) {
  const [tab, setTab] = useState("Description");
  const [windowWidth, setWindowWidth] = useState();

  const url1 =
    typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
      ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/RAV4.png`
      : `/img/RAV4.png`;
  const url2 =
    typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
      ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/RAV4(3).png`
      : `/img/RAV4(3).png`;

  const {
    query: { make, model },
  } = useRouter();

  const {
    props: { srcSet },
  } = getImageProps({
    alt: "novated-lease",
    width: 1440,
    height: 1090,
    src: url1,
  });
  const {
    props: { srcSet: srcSet2 },
  } = getImageProps({
    alt: "novated-lease",
    width: 1440,
    height: 686,
    src: url2,
  });

  const backgroundImageUrl1 = getBackgroundImage(srcSet);
  const backgroundImageUrl2 = getBackgroundImage(srcSet2);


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
    windowWidth > 1630 ? backgroundImageUrl1 : backgroundImageUrl2;

  return (
    <SpecificationsWrapper>
      <BackgroundDiv
        className="py-60px lg:py-90px relative"
        style={{ backgroundImage }}
      >
        <div className="container space-y-20px lg:space-y-40px z-20">
          <Title2_1 className="text-28px lg:text-36px text-center lg:text-start text-white capitalize">
            {make} {model} Specifications
          </Title2_1>
          <div>
            <SpecificationTabs setTab={setTab} tab={tab} />
            <div className="bg-brandWhite px-20px py-30px lg:px-30px lg:py-40px rounded-bl-8px rounded-br-8px">
              {tab === "Description" && (
                <CarDescription description={description} />
              )}
              {tab === "Details" && (
                <CarDetails details={specifications?.details} />
              )}
              {tab === "Features" && (
                <CarFeatures features={specifications?.features} />
              )}
              {tab === "Engine" && (
                <CarEngine engine={specifications?.engine} />
              )}
              {tab === "Drive Train" && (
                <CarDriveTrain drive_train={specifications?.drive_train} />
              )}
              {tab === "Fuel" && <CarFuel fuel={specifications?.fuel} />}
              {tab === "Dimensions" && (
                <CarDimensions dimensions={specifications?.dimensions} />
              )}
              {tab === "Towing Capacity" && (
                <CarTowingCapacity
                  towing_capacity={specifications?.towing_capacity}
                />
              )}
            </div>
          </div>
        </div>
      </BackgroundDiv>
    </SpecificationsWrapper>
  );
}

export default Specifications;
