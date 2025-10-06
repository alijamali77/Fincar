import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarDimensions({ dimensions }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Dimensions
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Length</Label>
        <Detail>{dimensions?.length}</Detail>
        <Label>Width</Label>
        <Detail>{dimensions?.width}</Detail>
        <Label>Height</Label>
        <Detail>{dimensions?.height}</Detail>
        <Label>Front Track</Label>
        <Detail>{dimensions?.frontTrack}</Detail>
        <Label>Rear Track</Label>
        <Detail>{dimensions?.rearTrack}</Detail>
        <Label>Ground Clearance</Label>
        <Detail>{dimensions?.groundclearance}</Detail>
        <Label>Gross Vehicle Mass</Label>
        <Detail>{dimensions?.grossVehicleMass}</Detail>
        <Label>Gross Combination Mass</Label>
        <Detail>{dimensions?.grossCombinationMass}</Detail>
      </div>
    </div>
  );
}

export default CarDimensions;
