import {useEffect, useState, useCallback, useMemo, useContext} from "react";
import { useRouter } from "next/router";

import useSEO_landing_page from "@/src/hooks/useSEO_landing_page";
import removeSign from "@/src/func/removeSign";
import separateNumber from "@/src/func/separateNumber";
import Footer from "@/components/Common/Footer/Footer";
import Navbar from "@/components/Common/Navbar/Navbar";
import IncludedServices from "@/components/CustomizeNovatedLease/IncludedServices";
import ModalLoading from "./Common/ModalLoading";
import GenerateQuote from "./SEO-landing-page/GenerateQuote";
import VariantsImg from "./SEO-landing-page/VariantsImg";
import Benefits from "./Landing/Benefits";
import Button from "./Common/Button";
import Variants from "./SEO-landing-page/Variants";
import Specifications from "./SEO-landing-page/Specifications";
import MyCarousel from "./Landing/Testimonials/Carousel";
import FrequentlyQuestions from "./Landing/FrequentlyQuestions";
import InstantQuote from "./Landing/InstantQuote";
import Others from "./SEO-landing-page/Others";
import Text2_1 from "./Common/Typography/Text2_1";
import AddContentCard from "@/components/CustomizeNovatedLease/Content/AddContentCard";
import LogStateAccount from "@/components/context";
import ContentCarousel from "@/components/CustomizeNovatedLease/Content/ShowContentsCard";

const SEOLandingPage = ({ dataSEO, otherModel, similarModels }) => {
  const [formData, setFormData] = useState({
    avg_km: null,
    salary: null,
    make: "a",
    model: "toyota",
    variant: "",
    price: "",
    idMake: 1,
    idModel: 1,
    idVariant: null,
    is_ev: false,
    is_new: true,
  });
  const [variantsList, setVariantsList] = useState();

  const router = useRouter();
  const make = dataSEO?.data?.make_name;
  const model = dataSEO?.data?.model_name;
  // const { make, model } = router.query;

  const listData = useMemo(
    () => ({
      variants: dataSEO?.data?.variants_list || [],
    }),
    [dataSEO]
  );

  const isUserContentWriter = useContext(LogStateAccount)?.accountInfo?.roles.some(role => role.name === "content-writer");

  // const { data: dataSEO, error, isFetching } = useSEO_landing_page(make, model);

  const mutation = useSEO_landing_page(make, model, "post");

  const generateQuote = useMemo(
    () => ({
      auto_variant_id: formData.idVariant,
      variant: formData.variant,
      salary: removeSign(formData.salary),
      avg_km: removeSign(formData.avg_km),
    }),
    [formData]
  );

  const handleGenerateQuote = useCallback(() => {
    mutation.mutate(generateQuote, {
      onSuccess: (data) => {
        if (!data?.meta?.error) {

          const instantQuote = {
            auto_make_id: data?.data?.instance_quote.auto_make_id,
            auto_model_id: data?.data?.instance_quote.auto_model_id,
            auto_variant_id: data?.data?.instance_quote.auto_variant_id,
            make: data?.data?.instance_quote.auto_make_name,
            model: data?.data?.instance_quote.auto_model_name,
            variant: data?.data?.instance_quote.auto_variant_name,
            salary: removeSign(formData?.salary),
            avg_km: removeSign(formData?.avg_km),
            is_new: 1,
            is_ev: 0,
            price: 1,
          };

          localStorage.setItem("SEO_data", JSON.stringify(generateQuote));
          localStorage.setItem("dataLanding", JSON.stringify(instantQuote));

          router.push("/novated-lease-calculator/novated-lease");
        } else {
          console.error("Error:", data.meta.msg);
        }
      },
      onError: (error) => {
        console.error("Error:", error);
      },
    });
  }, [generateQuote, mutation, router]);

  const handleClick = useCallback(() => {

    document
      .getElementById("generateQuote")
      ?.scrollIntoView({ behavior: "smooth" });

  }, []);

  // useEffect(() => {
  //   if (error) {
  //     router.push("/novated-lease-calculator/");
  //   }
  // }, [error, router]);

  useEffect(() => {
    if (dataSEO) {
      setVariantsList(dataSEO?.data?.variants_list);
    }
  }, [dataSEO]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem("SEO_data");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    const SEO_initial = JSON.parse(localStorage.getItem("SEO_data"));

    if (SEO_initial) {
      setFormData((prev) => ({
        ...prev,
        variant: SEO_initial.variant,
        salary: separateNumber(SEO_initial.salary),
        avg_km: separateNumber(SEO_initial.avg_km),
        idVariant: SEO_initial.auto_variant_id,
      }));
    }

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <>
      <div className="font-roboto bg-brandWhite">
        <Navbar />
        <div className="border-b border-brandNeutral ">
          <div className="flex flex-col">
            <div className="container">
              <div
                className="py-60px lg:py-90px flex flex-col items-center justify-center lg:flex-row w-full gap-60px"
                id="generateQuote" >
                <GenerateQuote
                  variantsList={variantsList}
                  setVariants={setVariantsList}
                  make={make}
                  model={model}
                  formData={formData}
                  setFormData={setFormData}
                  listData={listData}
                  className="flex-1 pt-4"
                  onClick={handleGenerateQuote}
                >
                  <Text2_1 className="text-center text-black min-h-[72px]">
                    Save money on your{" "}
                    <span className="text-brandBlue capitalize">
                      {make} {model}
                    </span>{" "}
                    purchase!
                  </Text2_1>
                </GenerateQuote>
                <div className="w-full lg:w-1/2">
                  <VariantsImg
                    image={dataSEO?.data?.variant_images[0]}
                    make={make}
                    model={model}
                  />
                </div>
              </div>
            </div>
            <Benefits>
              What is a Novated Lease and why would I consider getting one for
              my{" "}
              <span className="capitalize">
                {make} {model}
              </span>
              ?
            </Benefits>
            <div className="container flex flex-col gap-60px lg:gap-90px py-60px lg:py-90px">
              <IncludedServices>
                <div className="w-auto">
                  <Button
                    className="bg-brandYellow shadow-brandYellow text-white hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none"
                    onClick={handleClick}
                  >
                    <span>
                      Start my
                      <span className="capitalize">
                      {"\u00A0"}{make}{"\u00A0"}{model}{"\u00A0"}
                      </span>
                      Instant Quote
                    </span>
                  </Button>
                </div>
              </IncludedServices>
            </div>
            <ContentCarousel
                make={make}
                model={model}
            />
            <Variants setFormData={setFormData}>
              Save your next car purchase with a{" "}
              <span className="capitalize">
                {make} {model}
              </span>{" "}
              Variant and Novated Leasing
            </Variants>
            <Specifications
              specifications={dataSEO?.data?.specifications}
              description={dataSEO?.data?.description}
            />
            <MyCarousel testimonials={dataSEO?.data?.testimonials}>
              Here’s what some of our customers had to say about{" "}
              <span className="capitalize">
                {make} {model}
              </span>
              ...
            </MyCarousel>
            <FrequentlyQuestions />
            <Others
              make={make}
              model={model}
              otherModel={otherModel}
              similarModels={similarModels}
            />
            <InstantQuote />
          </div>
        </div>
        <Footer />
      </div>
      <ModalLoading open={mutation.isLoading} close={mutation.isLoading} />
    </>
  );
};

export default SEOLandingPage;
