import useOtherModel from "@/src/hooks/useOtherModel";
import Link from "next/link";
import React from "react";
import Text4 from "../Common/Typography/Text4";
import { back_url, front_url } from "@/src/enviroments";


function OtherModels({ make , otherModel }) {
  // const { data } = useOtherModel(make);
  return (
    <div className="flex flex-col items-start gap-20px ">
      <h4 className="capitalize text-brandBlue text-20px font-semibold lg:text-28px">
        Other {make} Models
      </h4>
      <div className="flex flex-wrap gap-3">
        {otherModel?.data?.models.map((model, index) => {
          const [makeName, modelName] = model.split(" ");
          return (
            <React.Fragment key={index}>
              <div className="flex gap-3">
                <a
                  href={`${front_url}/novated-lease/${makeName}/${modelName}`}
                >
                  <Text4 className="text-brandGray-200 whitespace-nowrap">
                    {model}
                  </Text4>
                </a>
                {index !== otherModel?.data?.models - 1 && (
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

export default OtherModels;
