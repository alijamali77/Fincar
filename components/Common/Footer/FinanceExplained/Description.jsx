import getCurrentYear from "@/src/func/getCurrentYear";
import NextImage from "../../NextImage";
import PlainImg from "../../PlainImg";
import styles from "../Footer.module.css";
import LoginModal from "../../Navbar/LoginModal";
import { useState } from "react";

function Description() {
  const [openModalLogin, setOpenModalLogin] = useState(false);
  
  return (
    <div className=" flex flex-col w-fit ">
      <div
        className={`text-15px flex flex-col items-center ${styles.footer_logo_responsive}`}
      >
        <NextImage
          src="/img/Logo/Logo.png"
          className=""
          width="172"
          height="52"
          alt="FinCar/novated-lease"
        />
        <h5 className="flex justify-center items-center mt-30px text-brandGray font-normal">
          © {getCurrentYear()} Fincar Finance
        </h5>
      </div>
      <div className="mb-20px lg:mb-10px xl:mb-10px 2xl:mb-10px text-15px">
        <p className="text-brandGray leading-20px tracking-0.25 font-normal text-start smm:text-center sm:text-center md:text-center">
          Level 2, 9 Help Street Chatswood NSW 2067, Australia ABN: 67 107
          751 931, Credit Licence: 387894
        </p>
      </div>
      <div
        className={`text-12px font-medium flex flex-col gap-10px justify-center items-center
        text-brandBlue ${styles.footer_link_responsive}`}
      >
        <a
          href="https://www.fincar.com.au/free-quote-novated-lease/#0"
          target="_blank"
        >
          Terms & Conditions
        </a>
        <a href="#">Privacy Policy</a>
        <a href="#">Novated Leasing Videos</a>
        <p className="cursor-pointer" onClick={() => setOpenModalLogin(true)}> Login/Register</p>
      </div>
      <LoginModal
        open={openModalLogin}
        close={() => setOpenModalLogin(false)}
      />
    </div>
  );
}

export default Description;
