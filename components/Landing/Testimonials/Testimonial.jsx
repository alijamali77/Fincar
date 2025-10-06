import styled from "@emotion/styled";
import { motion } from "framer-motion";
import "animate.css/animate.min.css";

function Testimonial({ children, previous, next, itemId, current }) {
  const Div = styled.div`
    display: -webkit-box;
    -webkit-line-clamp: ${({ itemId }) =>
      itemId === previous || itemId === next ? "3" : ""};
    -webkit-box-orient: vertical;
    overflow: hidden;
  `;
  return (
    <Div itemId={itemId}>
      <p
        className=" text-center  text-brandBlue text-22px font-semibold font-roboto "
        // initial={{ opacity: 0.2}}
        // animate={{
        //   opacity: itemId === current || itemId === previous || itemId ===  next ? 1 : 0
        // }}
        // transition={{ duration: 1 }}
      >
        {children}
      </p>
    </Div>
  );
}

export default Testimonial;
