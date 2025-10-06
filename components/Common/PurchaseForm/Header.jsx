import { useRouter } from "next/router";
import Text2_1 from "../Typography/Text2_1";

function Header({ children }) {
  const router = useRouter();

  const { slug } = router.query;
  return <>{children}</>;
}

export default Header;
