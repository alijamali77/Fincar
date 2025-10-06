import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarFuel({ fuel }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Fuel Specifications
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Fuel Type</Label>
        <Detail>{fuel?.fuelType}</Detail>
        <Label>Fuel Consumption Combined (Average)</Label>
        <Detail>{fuel?.fuelConsumptionCombined}</Detail>
        <Label>Fuel Consumption City (Average)</Label>
        <Detail>{fuel?.fuelConsumptionCity}</Detail>
        <Label>Fuel Consumption Highway (Average)</Label>
        <Detail>{fuel?.fuelConsumptionHighway}</Detail>
        <Label>Emission Standard</Label>
        <Detail>{fuel?.emissionStandard}</Detail>
      </div>
    </div>
  );
}

export default CarFuel;
