import Image from "@/components/Common/NextImage";
import styled from "@emotion/styled";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.55;
`;

function VariantsImg({ className, image, make, model }) {

  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      <Div className="w-full">
        <Image
          style={{ objectFit: "cover", objectPosition: "center" }}
          fill
          src={image}
          className="rounded-8px"
          alt={`novated-lease-${make}-${model}`}
          priority="true"
        />
      </Div>
    </div>
  );
}

export default VariantsImg;
