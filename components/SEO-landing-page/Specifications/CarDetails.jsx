import Text3 from "@/components/Common/Typography/Text3";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarDetails({ details }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Details
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Price</Label>
        <Detail>{details?.amountRrp}</Detail>
        <Label>Country of Origin</Label>
        <Detail>{details?.countryName}</Detail>
        <Label>Body Style</Label>
        <Detail>{details?.body}</Detail>
        <Label>Safety ANCAP Rating</Label>
        <Detail>{details?.ancap}</Detail>
        <Label>Release Date</Label>
        <Detail>{details?.releaseDate}</Detail>
        <Label>Number of Doors</Label>
        <Detail>{details?.numDoors}</Detail>
        <Label>Drive Type</Label>
        <Detail>{details?.driveType}</Detail>
        <Label>Seating Capacity</Label>
        <Detail>{details?.numSeats}</Detail>
        <Label>VIN Plate Location</Label>
        <Detail>{details?.vinCompPlateCode}</Detail>
        <Label>Boot Space</Label>
        <Detail>{details?.boot_space}</Detail>
        <Label>Compliance Plate Location</Label>
        <Detail>{details?.vinLocationName}</Detail>
      </div>
    </div>
  );
}

export default CarDetails;
