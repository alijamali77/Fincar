import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarDescription({ description }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;

  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Description
      </Text3>
      <div className="w-full">
        <Detail>{description}</Detail>
      </div>
    </div>
  );
}

export default CarDescription;
