import NextImage from "../NextImage";
import styled from "@emotion/styled";

const ImageContainer = styled.div`
  top: ${({top}) => top};
  left: ${({left}) => left};
  transform: ${({transform}) => transform};
  position: absolute;
`;

function ImageFBT({ is_fbt , top,left,transform ,className}) {
  return (
    !!is_fbt && (
   
        <NextImage src="/img/FBT3.png" width="300" height="300" className={className} priority="true"/>

    )
  );
//   return (
//     !!is_fbt && (
//       <ImageContainer top={top} left={left} transform={transform}>
//         <Image src="/img/FBT.png" width="300" height="300" className={className} />
//       </ImageContainer>
//     )
//   );
}

export default ImageFBT;
