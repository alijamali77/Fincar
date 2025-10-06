import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarEngine({ engine }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Engine
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Type</Label>
        <Detail>{engine?.engineType}</Detail>
        <Label>Size</Label>
        <Detail>{engine?.engineSize}</Detail>
        <Label>Power</Label>
        <Detail>{engine?.power}</Detail>
        <Label>Torque</Label>
        <Detail>{engine?.torque}</Detail>
        <Label>Cylinders</Label>
        <Detail>{engine?.cylinders}</Detail>
        <Label>Number of Valves</Label>
        <Detail>{engine?.numberOfValves}</Detail>
        <Label>Valves</Label>
        <Detail>{engine?.valveGearName}</Detail>
        <Label>Compression Ratio</Label>
        <Detail>{engine?.compressionRatio}</Detail>
        <Label>Bore/stroke</Label>
        <Detail>{engine?.boreStroke}</Detail>
      </div>
    </div>
  );
}

export default CarEngine;
