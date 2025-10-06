import {useCallback, useContext, useEffect, useMemo, useState} from "react";
import { useRouter } from "next/router";
import Navbar from "@/components/Common/Navbar/Navbar";
import Footer from "@/components/Common/Footer/Footer";
import IncludedServices from "@/components/CustomizeNovatedLease/IncludedServices";
import ModalLoading from "./Common/ModalLoading";
import GenerateQuote from "./SEO-landing-page/GenerateQuote";
import VariantsImg from "./SEO-landing-page/VariantsImg";
import Benefits from "./Landing/Benefits";
import Button from "./Common/Button";
import MyCarousel from "./Landing/Testimonials/Carousel";
import FrequentlyQuestions from "./Landing/FrequentlyQuestions";
import InstantQuote from "./Landing/InstantQuote";
import separateNumber from "@/src/func/separateNumber";
import useSEO_make from "@/src/hooks/useSEO_make";
import useModels from "@/src/hooks/useModel";
import useVariants from "@/src/hooks/useVariant";
import Models from "./SEO-landing-page/Models";
import removeSign from "@/src/func/removeSign";
import Text2_1 from "./Common/Typography/Text2_1";
import Head from "next/head";
import AddContentCard from "@/components/CustomizeNovatedLease/Content/AddContentCard";
import ContentCarousel from "@/components/CustomizeNovatedLease/Content/ShowContentsCard";
import LogStateAccount from "@/components/context";

function SEOMake() {
  const [isScroll, setIsScroll] = useState(false);
  const [modelsList, setModelsList] = useState([]);
  const [variantsList, setVariantsList] = useState([]);
  const [formData, setFormData] = useState({
    avg_km: null,
    salary: null,
    make: "a",
    model: null,
    variant: null,
    idMake: null,
    idModel: null,
    idVariant: null,
    is_ev: false,
    is_new: true,
  });

  const router = useRouter();

  const {make : makeSlug} = router.query;

  const handleClick = useCallback(() => {
    const element = document.getElementById("generateQuote");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const isUserContentWriter = useContext(LogStateAccount)?.accountInfo?.roles.some(role => role.name === "content-writer");

  const mutation = useSEO_make(makeSlug, "POST");
  

  const {
    data: dataSEO,
    error,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isLoading,
  } = useSEO_make(makeSlug);

  const { data: models, isFetching: modelsIsFetching } = useModels(
    formData.idMake
  );

  const { data: variants, isFetching: variantsIsFetching } = useVariants(
    formData.idModel
  );

  const listData = useMemo(
    () => ({
      variants: variants?.data?.auto_variants?.data || [],
      models: models?.data?.auto_models?.data || [],
    }),
    [models, variants]
  );

  const generateQuote = useMemo(
    () => ({
      avg_km: removeSign(formData.avg_km),
      salary: removeSign(formData.salary),
      auto_model_id: formData.idModel,
      auto_variant_id: formData.idVariant,
    }),
    [formData]
  );

  const handleGenerateQuote = useCallback(() => {
    mutation.mutate(generateQuote, {
      onSuccess: (data) => {
        if (!data?.meta?.error) {
          const instantQuote = {
            auto_make_id: data.data.instance_quote.auto_make_id,
            auto_model_id: data.data.instance_quote.auto_model_id,
            auto_variant_id: data.data.instance_quote.auto_variant_id,
            make: data.data.instance_quote.auto_make_name,
            model: data.data.instance_quote.auto_model_name,
            variant: data.data.instance_quote.auto_variant_name,
            salary: removeSign(formData.salary),
            avg_km: removeSign(formData.avg_km),
            is_new: 1,
            is_ev: 0,
            price: 1,
          };

          localStorage.setItem("dataLanding", JSON.stringify(instantQuote));
          localStorage.setItem("SEO_data", JSON.stringify(instantQuote));
          router.push("/novated-lease-calculator/novated-lease");
        } else {
          console.error("Error:", data.meta.msg);
        }
      },
      onError: (error) => console.error("Error:", error),
    });
  }, [generateQuote, mutation, router, formData]);

  const  make  = dataSEO?.pages[0]?.data?.make_name


  useEffect(() => {
  
    if (isScroll && !variantsIsFetching) {
      handleClick();
      setIsScroll(false);
    }

    if(dataSEO?.pages[0].message === "No matching auto make found"){
      router.push('/404')
    } else if (dataSEO) {
      setFormData((prev) => ({
        ...prev,
        idMake: dataSEO?.pages[0]?.data?.make_id,
      }));
    }

    if (models) setModelsList(models?.data?.auto_models?.data);
    if (variants) setVariantsList(variants?.data?.auto_variants?.data);
  }, [dataSEO, models, variants, isScroll]);

  useEffect(() => {
    if (error) {
      localStorage.removeItem("partner_data")
      localStorage.removeItem("lodge_token")
      router.push("/novated-lease-calculator/");
    }
  }, [error, router]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem("SEO_data");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    const SEO_initial = JSON.parse(localStorage.getItem("SEO_data"));
    if (SEO_initial) {
      setFormData((prev) => ({
        ...prev,
        make: SEO_initial.make,
        model: SEO_initial.model,
        variant: SEO_initial.variant,
        salary: separateNumber(SEO_initial.salary),
        avg_km: separateNumber(SEO_initial.avg_km),
        idVariant: SEO_initial.auto_variant_id,
        idModel: SEO_initial.auto_model_id,
        is_new: 1,
        is_ev: 0,
        price: 1,
      }));
    }

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <>
      <Head>
        <title>{make} Novated Lease Calculator</title>
      </Head>
      <div className="font-roboto bg-brandWhite">
        <Navbar />
        <div className="border-b border-brandNeutral">
          <div className="flex flex-col">
            <div className="container">
              <div
                className="py-60px lg:py-90px flex flex-col lg:flex-row w-full gap-40px"
                id="generateQuote"
              >
                <GenerateQuote
                  modelsList={modelsList}
                  variantsList={variantsList}
                  setModels={setModelsList}
                  setVariants={setVariantsList}
                  make={make}
                  listData={listData}
                  isSEO_make
                  formData={formData}
                  setFormData={setFormData}
                  onClick={handleGenerateQuote}
                  className="w-full pt-4"
                  SEO_make
                >
                  <Text2_1 className="text-center text-black">
                    Save money on your{" "}
                    <span className="text-brandBlue capitalize">{make}</span>{" "}
                    purchase!
                  </Text2_1>
                </GenerateQuote>
                <VariantsImg image={dataSEO?.pages[0]?.data?.main_image} />
              </div>
            </div>
            <Benefits>
              What is a Novated Lease and why would I consider getting one for
              my <span className="capitalize">{make}</span>?
            </Benefits>
            <div className="container flex flex-col gap-60px lg:gap-90px py-60px lg:py-90px">
              <IncludedServices>
                <div className="w-auto">
                  <Button
                    className="bg-brandYellow shadow-brandYellow text-white hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none"
                    onClick={handleClick}
                  >
                    Start my {"\u00A0"}<span className="capitalize">{make}</span>{"\u00A0"} Instant
                    Quote
                  </Button>
                </div>
              </IncludedServices>
              {
                isUserContentWriter &&
                  <AddContentCard
                      make={make}
                  />
              }
              <ContentCarousel
                  make={make}
              />
            </div>
            <Models
              models={dataSEO}
              setFormData={setFormData}
              fetchNextPage={fetchNextPage}
              hasNextPage={hasNextPage}
              isFetchingNextPage={isFetchingNextPage}
              modelsIsFetching={modelsIsFetching}
              setIsScroll={setIsScroll}
              make={makeSlug}
            >
              Save your next car purchase with a{" "}
              <span className="capitalize">{make}</span> Variant and Novated
              Leasing
            </Models>
            <MyCarousel testimonials={dataSEO?.data?.testimonals}>
              Here’s what some of our customers had to say about{" "}
              <span className="capitalize">{make}</span>...
            </MyCarousel>
            <FrequentlyQuestions />
            <InstantQuote />
          </div>
        </div>
        <Footer />
      </div>
      <ModalLoading
        open={
          isLoading ||
          modelsIsFetching ||
          variantsIsFetching ||
          mutation.isLoading
        }
        close={
          isLoading ||
          modelsIsFetching ||
          variantsIsFetching ||
          mutation.isLoading
        }
      />
    </>
  );
}

export default SEOMake;
