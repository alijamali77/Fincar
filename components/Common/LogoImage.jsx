import styled from "@emotion/styled";
import NextImage from "./NextImage";
const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 100%;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

function LogoImage({className,src,alt,loading,priority}) {
  return (
    <Div className={`${className}`}>
      {src ? (
        <NextImage
          src={src}
          fill
          style={{ objectFit: "contain", objectPosition: "center" }}
          alt={alt ? alt : `${src}-logo`}
          className="w-full"
          loading={loading}
          priority={priority}
        />
      ) : null}
    </Div>
  );
}

export default LogoImage;
