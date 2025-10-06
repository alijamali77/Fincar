import Link from "next/link";
import { FormEvent } from "react";

function Button({ className }) {
  const handleClick = () => {
    const element = document.getElementById("FormContainer");
    const element2 = document.getElementById("generateQuote");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (element2) {
      element2.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className={className}>
      <button
        onClick={handleClick}
        className=" text-center px-6 py-2.5 bg-brandAmber shadow text-white text-14px font-extrabold font-roboto rounded-4px"
      >
        Start my instant quote
      </button>
    </div>
  );
}

export default Button;
