import Head from "next/head";
import PartnerResetPassword from "@/components/Partner/PartnerResetPassword";

function PartnerResetPasswordPage(props) {
  return (
    <>
      <Head>
        <title>Reset Password</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <PartnerResetPassword token={props.token} />
    </>
  );
}

export default PartnerResetPasswordPage;

export async function getServerSideProps(context) {
  const token = context.query.token;
  if (!token) {
    return {
      redirect: {
        destination: "/partner/",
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
