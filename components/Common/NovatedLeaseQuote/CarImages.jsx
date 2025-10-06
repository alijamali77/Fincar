import Image from "@/components/Common/NextImage";
import styled from "@emotion/styled";

function CarImages({ className, img }) {
  return (
    <Div className={className}>
      <Image
        style={{ objectFit: "cover", objectPosition: "center" }}
        fill
        src={img}
        className=" rounded-8px "
      />
    </Div>
  );
}

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 100%;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
  @media (max-width: 1024px) {
    max-width: 450px;
  }
`;

export default CarImages;
