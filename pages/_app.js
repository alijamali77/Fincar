import "../styles/globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import { useState } from "react";
import LogStateAccount from "@/components/context";
import Navbar from "@/components/Common/Navbar/Navbar";
import Footer from "@/components/Common/Footer/Footer";
import { QueryClient, QueryClientProvider } from "react-query";
import Head from "next/head";
import {Toaster} from "react-hot-toast";


config.autoAddCss = false;

export default function App({ Component, pageProps }) {
  const [logState, setLogState] = useState(false);
  const [logStateAdmin, setLogStateAdmin] = useState(false);
  const [logStatePartner, setLogStatePartner] = useState(false);

  const [accountInfo, setAccountInfo] = useState(null);
  const [adminAccountInfo, setAdminAccountInfo] = useState(null);
  const [partnerAccountInfo, setPartnerAccountInfo] = useState(null);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        keepPreviousData: true,
      },
    },
  });
  const favicon =
    typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
      ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/Logo/favicon.png`
      : `/img/Logo/favicon.png`;
  return (
    <LogStateAccount.Provider
      value={{
          logState, setLogState,
          accountInfo, setAccountInfo,

          logStateAdmin, setLogStateAdmin,
          adminAccountInfo, setAdminAccountInfo,

          logStatePartner, setLogStatePartner,
          partnerAccountInfo, setPartnerAccountInfo
      }}
    >
      <QueryClientProvider client={queryClient}>
        <Head>
          <link rel="icon" href={favicon} />
        </Head>
        <Component {...pageProps} />
        <Toaster />
      </QueryClientProvider>
    </LogStateAccount.Provider>
  );
}
