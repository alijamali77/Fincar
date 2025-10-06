import Title from "./Title";
import CarouselMobile from "./Carousel/CarouselMobile";
import App from "./Carousel/Swiper";
import useTestimonials from "@/src/hooks/useTestimonials";
import ModalLoading from "@/components/Common/ModalLoading";

export default function MyCarousel({ children, testimonials }) {
  const { data, isLoading, error } = useTestimonials();
  return (
    <>
      <div className="bg-brandSlate pt-60px pb-[80px] lg:py-90px   w-full h-auto">
        <div className="">
          <div className="px-20px w-full">
            <Title title={children} />
          </div>
          <div className="block lg:hidden ">
            <CarouselMobile testimonials={data?.data?.testimonals} />
          </div>
          <div className="hidden lg:block  mx-auto">
            <App testimonials={data?.data?.testimonals} />
          </div>
        </div>
      </div>
      <ModalLoading open={isLoading} close={isLoading} />
    </>
  );
}
