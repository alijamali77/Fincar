import Text4 from "./Typography/Text4";
import Link from "next/link"

function ForgotPasswordText({admin}) {
  return (
    <Link href={!admin ? "/novated-lease-calculator/forgot-Passwrod" : "/crm/forgot-passwrod"}>
      <Text4 className="text-brandBlue cursor-pointer">Forgot password?</Text4>
    </Link>
  );
}

export default ForgotPasswordText;
