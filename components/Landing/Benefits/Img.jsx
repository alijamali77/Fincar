import Image from "@/components/Common/NextImage";
import styled from "@emotion/styled";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  width:100%;
  aspect-ratio: 1.35;
`;

function Img({ src, alt }) {
  return (
    <Div>
      <Image
        style={{ objectFit: "cover", objectPosition: "center" }}
        fill
        className="w-full"
        src={src}
        alt={alt}
      />
    </Div>
  );
}

export default Img;
