import getCurrentYear from "@/src/func/getCurrentYear";
import Subtitle from "../Common/Typography/Subtitle";

function Footer({className}) {
  return (
    <div className={`${className}`}>
      <Subtitle className="font-medium text-12px text-center">
        All Rights Reserved © {getCurrentYear()} Fincar Finance
      </Subtitle>
    </div>
  );
}

export default Footer;
