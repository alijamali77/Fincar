import Image from "@/components/Common/NextImage";
import Text3 from "../Common/Typography/Text3";
import Text2 from "../Common/Typography/Text2";
import Text5 from "../Common/Typography/Text5";
import Button from "../Common/Button";
import Text1 from "../Common/Typography/Text2";
import Link from "next/link";

function EnquiryCard({ query }) {
  return (
    <div className="p-20px rounded-4px shadow-Elevation ">
      <div className="flex gap-30px items-start">
        <div>
          <Text3 className="text-brandBlue mb-2">Enquiry #{query.id}</Text3>
          <Image
            src={query.make_model_variant_image}
            width="200"
            height="200"
            className="rounded-4px"
          />
        </div>
        <div className="flex flex-col flex-1 gap-3">
          <div className="flex justify-between w-full mb-2">
            <Text2 className="text-brandBlack">
              {query.make_model_variant_name}
            </Text2>
            <Text1 className="text-brandBlue">
              ${query?.msrp?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
            </Text1>
          </div>
          <Text5 className="text-brandGray-150">
            {" "}
            Customer Name: {query.customer_name}
          </Text5>
          <Text5 className="text-brandGray-150">
            {" "}
            Created on {query.created_on}{" "}
          </Text5>
          <Text5 className="text-brandGray-150">
            {" "}
            Last updated on: {query.last_updated}{" "}
          </Text5>
          <Link className="w-full" href={`/crm/enquiry/${query.id}`}>
            <Button className="border border-brandBlue rounded-4px bg-white text-brandBlue h-9">
              View Enquiry
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default EnquiryCard;
