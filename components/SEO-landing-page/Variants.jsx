import useSEO_variants from "@/src/hooks/useSEO_variants";
import Title2_1 from "../Common/Typography/Title2_1";
import VariantCard from "./VariantCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";
import PlainImg from "../Common/PlainImg";

function Variants({ children, setFormData, className }) {
  const router = useRouter();
  const { model, make } = router.query;

  const { data, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useSEO_variants(make, model);

  const handleMore = async () => {
    fetchNextPage();
  };

  return (
    <div className={`bg-brandGray-50 py-60px lg:py-90px ${className}`}>
      <div className="container flex flex-col items-center">
        <Title2_1 className="text-brandBlue max-w-[650px] mb-60px">
          {children}
        </Title2_1>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-40px md:gap-4">
          {data?.pages.map((page) =>
            page?.data?.variants?.map((variant) => (
              <VariantCard key={variant.id} {...variant} setFormData={setFormData} />
            ))
          )}
        </div>
        {hasNextPage && (
          <div className="w-full mt-30px flex items-center justify-center">
            <div className="border-t border-gray-400 flex-1" />
            <button
              onClick={handleMore}
              className="flex justify-center items-center p-2 h-[40px] text-gray-400 font-extrabold text-12px"
            >
              {isFetchingNextPage ? (
                <PlainImg src="/img/Loading/Loading3.gif" width={50} height={40} />
              ) : (
                <div className="w-[101px] flex justify-center items-center gap-2">
                  <FontAwesomeIcon icon={faChevronDown} className="text-16px mb-1" />
                  <span>Show More</span>
                </div>
              )}
            </button>
            <div className="border-t border-gray-400 flex-1" />
          </div>
        )}
      </div>
    </div>
  );
}

export default Variants;
