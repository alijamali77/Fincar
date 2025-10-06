import Link from "next/link";
import React from "react";
import Text4 from "../Common/Typography/Text4";
import useSimilarModels from "@/src/hooks/useSimilarModels";
import { front_url } from "@/src/enviroments";

function SimilarModels({ model, similarModels }) {
  // const { data } = useSimilarModels(model);

  return (
    <div className="flex flex-col items-start gap-20px ">
      <h4 className="capitalize font-semibold text-brandBlue text-20px lg:text-28px">
        Similar Models
      </h4>
      <div className="flex flex-wrap gap-3">
        {similarModels?.data?.map((m, index) => {
          return (
            <React.Fragment key={index}>
              <div className="flex gap-3">
                <a href={`${front_url}/novated-lease/${m.make_slug}/${m.model_slug}`}>
                  <Text4 className="text-brandGray-200 whitespace-nowrap">
                    {m.make_name} {m.model_name}
                  </Text4>
                </a>
                {index !== similarModels?.data - 1 && (
                  <div className=" border-l border-gray-300 " />
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default SimilarModels;
