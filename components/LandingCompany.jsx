import Navbar from "@/components/Common/Navbar/Navbar";
import Footer from "@/components/Common/Footer/Footer";
import PurchaseForm from "@/components/Landing/PurchaseForm";
import WhoIsFinCar from "@/components/Landing/WhoIsFinCar";
import Benefits from "@/components/Landing/Benefits";
import FrequentlyQuestions from "@/components/Landing/FrequentlyQuestions";
import MyCarousel from "./Landing/Testimonials/Carousel";
import InstantQuote from "@/components/Landing/InstantQuote";
import { useRouter } from "next/router";

function LandingCompany({dataCompany,company}) {
  const router = useRouter();

  const { slug } = router.query;

  return (
    <>
      <Navbar dataCompany={dataCompany} />
      <PurchaseForm dataCompany={dataCompany} company={company}>
        <p className="text-center text-brandBlue text-32px lg:text-45px leading-40px tracking-0.1  font-semibold  capitalize">
          {dataCompany?.company_name} Novated Leasing Calculator
        </p>
      </PurchaseForm>
      <Benefits />
      <WhoIsFinCar />
      <MyCarousel />
      <FrequentlyQuestions />
      <InstantQuote />
      <Footer />
    </>
  );
}

export default LandingCompany;


