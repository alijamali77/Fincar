import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarTowingCapacity({ towing_capacity }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Towing Capacity
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Braked Towing Capacity</Label>
        <Detail>{towing_capacity?.brakedTowingCapacity}</Detail>
        <Label>Unbraked Towing Capacity</Label>
        <Detail>{towing_capacity?.unbrakedTowingCapacity}</Detail>
      </div>
    </div>
  );
}

export default CarTowingCapacity;
