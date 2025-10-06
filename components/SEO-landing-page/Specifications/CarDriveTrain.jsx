import Text3 from "@/components/Common/Typography/Text3";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";

function CarDriveTrain({ drive_train }) {
  const router = useRouter();

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Drivetrain and Wheels
      </Text3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-40px gap-y-10px w-full">
        <Label>Drivetrain and Wheels</Label>
        <Detail>{drive_train?.transmission}</Detail>
        <Label>Drive Type</Label>
        <Detail>{drive_train?.driveType}</Detail>
        <Label>Steering Type</Label>
        <Detail>{drive_train?.steeringType}</Detail>
        <Label>Turning Circle</Label>
        <Detail>{drive_train?.turningCircle}</Detail>
        <Label>Brake (Front) Type</Label>
        <Detail>{drive_train?.frontBrakeType}</Detail>
        <Label>Front Tyre & Wheel Size</Label>
        <Detail>{drive_train?.frontTyreAndWheelSize}</Detail>
        <Label>Rear Tyre & Wheel Size</Label>
        <Detail>{drive_train?.rearTyreAndWheelSize}</Detail>
        <Label>Front Suspension Type</Label>
        <Detail>{drive_train?.frontSuspensionType}</Detail>
        <Label>Rear Suspension Type</Label>
        <Detail>{drive_train?.rearSuspensionType}</Detail>
      </div>
    </div>
  );
}

export default CarDriveTrain;
