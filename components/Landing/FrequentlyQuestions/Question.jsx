import Image from "@/components/Common/NextImage";
import styled from "@emotion/styled";

function Question({
  children,
  className,
  handleIsOpen,
  handleIsClose,
  currentQuestion,
  index,
}) {
  const Open = styled.div`
    display: ${({ index }) => (currentQuestion[index] ? "none" : "")};
  `;
  const Close = styled.div`
    display: ${({ index }) => (currentQuestion[index] ? "" : "none")};
  `;
  return (
    <div className={className}>
      <Open
        index={index}
        className="bg-brandGray-50 border-b border-b-brandGray-100 text-brandBlack hover:bg-brandSky-100 hover:text-brandBlue-800 w-full py-2 px-4 flex justify-between "
        onClick={handleIsOpen}
      >
        <span className="  text-16px font-normal font-roboto flex justify-center mr-4">
          {children}
        </span>
        <div className="min-w-[24px]">
          <Image
            src="/img/Icon/add_circle.svg"
            width="24"
            height="24"
            alt="add_circle"
          />
        </div>
      </Open>
      <Close
        index={index}
        className="bg-brandBlue py-2 px-4 flex justify-between"
        onClick={handleIsClose}
      >
        <span className=" text-white text-16px font-normal font-roboto justify-center mr-4">
          {children}
        </span>
        <div className="min-w-[24px]">
          <Image
            src="/img/Icon/remove_circle_outline.svg"
            width="24"
            height="24"
            alt="remove_circle_outline"
          />
        </div>
      </Close>
    </div>
  );
}

export default Question;
