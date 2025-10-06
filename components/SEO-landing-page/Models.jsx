import Title2_1 from "../Common/Typography/Title2_1";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons"
import PlainImg from "../Common/PlainImg";
import ModelCard from "./ModelCard";

function Models({
  children,
  models,
  fetchNextPage,
  hasNextPage,
  className,
  setFormData,
  isFetchingNextPage,
  models_isFetching,
  setIsScroll,
  make,
}) {


  const handleMore = async () => {
    fetchNextPage();
  };
  return (
    <div className={`bg-brandGray-50 py-60px lg:py-90px w-full ${className}`}>
      <div className="container flex flex-col items-center  ">
        <Title2_1 className="text-brandBlue max-w-[650px] mb-60px">
          {children}
        </Title2_1>
        <div className=" grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-40px  md:gap-4 w-full">
          {models?.pages
            .map((page) =>
              page?.data?.models_list?.map((model) => (
                <ModelCard
                  {...model}
                  setFormData={setFormData}
                  models_isFetching={models_isFetching}
                  make={make}
                  setIsScroll={setIsScroll}
                />
              ))
            )}
        </div>
        <div className="w-full mt-30px">
          {hasNextPage && (
            <div
              onClick={handleMore}
              className="flex  items-center justify-center "
            >
              <div className="border-t border-gray-400 flex-1" />
              <button className="flex justify-center items-center p-2  h-[40px] text-gray-400 font-extrabold text-12px">
                {isFetchingNextPage ? (
                  <PlainImg
                    src="/img/Loading/Loading3.gif"
                    width={50}
                    height={40}
                  />
                ) : (
                  <div className="w-[101px] flex justify-center items-center  gap-2">
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className="text-16px  mb-1"
                    />
                    <span className="">Show More</span>
                  </div>
                )}
              </button>

              <div className="border-t border-gray-400 flex-1" />
            </div>
          )}
          {!hasNextPage && null}
        </div>
      </div>
    </div>
  );
}

export default Models;
