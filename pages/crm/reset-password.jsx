import AdminResetPassword from "@/components/Admin/AdminResetPassword";
import ForgotPassword from "@/components/ForgotPassword";
import ResetPassword from "@/components/ResetPassword";
import { redirect } from "next/dist/server/api-utils";
import Head from "next/head";

function ResetPasswordPage(props) {
  return (
    <>
      <Head>
        <title>Reset Password</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <AdminResetPassword token={props.token} />
    </>
  );
}

export default ResetPasswordPage;

export async function getServerSideProps(context) {
  const token = context.query.token;
  if (!token) {
    return {
      redirect: {
        destination: "/novated-lease-calculator/",
        permanent: false,
      },
    };
  } else {
    return {
      props: {
        token: token,
      },
    };
  }
}
