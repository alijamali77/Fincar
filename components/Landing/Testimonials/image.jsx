import { motion } from "framer-motion";
import "animate.css/animate.min.css";
import PlainImg from "@/components/Common/PlainImg";

function Image({ src, current, itemId, next, previous }) {
  return (
    <div className="w-[100px] h-[100px] justify-center items-center inline-flex">
      <PlainImg
        className="w-[100px] h-[100px] rounded-full border-2 border-white "
        src={src}
        // initial={{ opacity: 0.2 }}
        // animate={{
        //   opacity:
        //     itemId === current || itemId === previous || itemId === next
        //       ? 1
        //       : 0,
        // }}
        // transition={{ duration: 1}}
      />
    </div>
  );
}

export default Image;
