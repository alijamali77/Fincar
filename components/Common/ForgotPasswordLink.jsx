import Link from "next/link"

function ForgotPasswordLink({admin, partner}) {
  let url = "/novated-lease-calculator/forgot-password";

  if (admin) {
    url = "/crm/forgot-password"
  }
  else if (partner) {
    url = "/partner/forgot-password";
  }

  return (
    <Link
      href={url}
      className="text-14px font-medium tracking-0.1  text-brandBlue cursor-pointer w-fit"
    >
      Forgot password?
    </Link>
  );
}

export default ForgotPasswordLink;
