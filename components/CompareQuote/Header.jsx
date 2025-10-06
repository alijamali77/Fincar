import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Back from "../Common/Back";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Text3 from "../Common/Typography/Text3";
import Link from "next/link";
import Subtitle2 from "../Common/Typography/Subtitle2";

function Header() {
  return (
    <div className="flex flex-col  lg:flex-row  items-center gap-4 lg:gap-10">
      <Back big className="w-fit" />
      <div className="flex items-center gap-2">
        <Link href="/novated-lease-calculator/my-quotes">
          <Subtitle2 className="text-brandZinc-500">My Quotes</Subtitle2>
        </Link>
        <FontAwesomeIcon
          icon={faChevronRight}
          className="text-14px text-brandZinc-500"
        />
        <Text3 className="text-brandBlue">Compare Quotes</Text3>
      </div>
    </div>
  );
}

export default Header;
