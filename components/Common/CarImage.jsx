import Image from "@/components/Common/NextImage";
import extractTerm from "@/src/func/extractTerm";
import styled from "@emotion/styled";

function CarImage({ className, src, alt, loading, sizes, priority }) {
  return (
    <Div className={className}>
      <Image
        style={{ objectFit: "cover", objectPosition: "center" }}
        fill
        src={src}
        className=" rounded-8px "
        alt={alt ? alt : "FinCar/novated-lease"}
        sizes={sizes}
        loading={loading}
        priority={priority}
      />
    </Div>
  );
}

const Div = styled.div`
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

export default CarImage;
