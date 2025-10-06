import Navbar from "@/components/Common/Navbar/Navbar";
import Footer from "@/components/Common/Footer/Footer";
import PurchaseForm from "@/components/Landing/PurchaseForm";
import WhoIsFinCar from "@/components/Landing/WhoIsFinCar";
import Benefits from "@/components/Landing/Benefits";
import FrequentlyQuestions from "@/components/Landing/FrequentlyQuestions";
import MyCarousel from "./Landing/Testimonials/Carousel";
import InstantQuote from "@/components/Landing/InstantQuote";
import EmbeddedVideo from "./Common/EmbeddedVideo";

function Landing() {

  return (
    <>
      <Navbar />
      <PurchaseForm>
        <p className="text-center text-brandBlue text-32px lg:text-45px leading-40px tracking-0.1  font-semibold  capitalize">
          Save on Your Next Car Purchase!
        </p>
      </PurchaseForm>
      <Benefits />
      <WhoIsFinCar />
      <MyCarousel />
      <FrequentlyQuestions />
      {/*<InstantQuote />*/}
      <Footer />
      
    </>
  );
}

export default Landing;
