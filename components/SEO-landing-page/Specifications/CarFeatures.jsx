import { useRouter } from "next/router";
import Detail, { Label } from "./Detail";
import { useState } from "react";
import Text3 from "@/components/Common/Typography/Text3";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import styled from "@emotion/styled";

const FeaturesWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 30px 10px 10px 20px /* 8px */;
  @media (min-width: 1024px) {
    padding: 1rem /* 16px */;
  }
`;

const FeactureWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  cursor: pointer;
  color: black;
`;

function CarFeatures({ features }) {
  const [currentFeatures, setCurrentFeatures] = useState([]);
  const router = useRouter();

  const handleClose = (index) => {
    let newArray = [...currentFeatures];
    newArray[index] = false;
    setCurrentFeatures(newArray);
  };

  const handleOpen = (index) => {
    let newArray = [...currentFeatures];
    newArray[index] = true;
    setCurrentFeatures(newArray);
  };

  const { make } = router.query;
  const { model } = router.query;
  return (
    <div className="flex flex-col gap-20px w-full">
      <Text3 className="text-brandBlue capitalize">
        {make} {model} Features
      </Text3>
      <div className="flex flex-col gap-20px lg:flex-row lg:gap-40px">
        <div className="flex flex-col gap-y-20px w-full">
          <div className="">
            {currentFeatures[0] && (
              <FeactureWrapper onClick={() => handleClose(0)}>
                <Detail>Brakes</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[0] && (
              <FeactureWrapper onClick={() => handleOpen(0)}>
                <Detail>Brakes</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[0] && (
              <FeaturesWrapper>
                <Label>Disc Brake Count</Label>
                <Detail>{features?.disc_brake_count}</Detail>
                <Label>Disc Brakes</Label>
                <Detail>{features?.disc_brakes}</Detail>
                <Label>Ventilated Disc Brake Count</Label>
                <Detail>{features?.ventilated_disc_brake_count}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[1] && (
              <FeactureWrapper onClick={() => handleClose(1)}>
                <Detail>Comfort</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[1] && (
              <FeactureWrapper onClick={() => handleOpen(1)}>
                <Detail>Comfort</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[1] && (
              <FeaturesWrapper>
                <Label>Air Conditioning</Label>
                <Detail>{features?.air_conditioning}</Detail>
                <Label>Armrests</Label>
                <Detail>{features?.armrests}</Detail>
                <Label>Drink Holders</Label>
                <Detail>{features?.drink_holders}</Detail>
                <Label>Driving</Label>
                <Detail>{features?.driving}</Detail>
                <Label>Vanity Mirror</Label>
                <Detail>{features?.vanity_mirror}</Detail>
                <Label>Ventilation System</Label>
                <Detail>{features?.ventilation_system}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[2] && (
              <FeactureWrapper onClick={() => handleClose(2)}>
                <Detail>Controls & Instruments</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[2] && (
              <FeactureWrapper onClick={() => handleOpen(2)}>
                <Detail>Controls & Instruments</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[2] && (
              <FeaturesWrapper>
                <Label>Trip Computer</Label>
                <Detail>{features?.trip_computer}</Detail>
                <Label>Voice Activating System</Label>
                <Detail>{features?.voice_activating_system}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[3] && (
              <FeactureWrapper onClick={() => handleClose(3)}>
                <Detail>Electrical</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[3] && (
              <FeactureWrapper onClick={() => handleOpen(3)}>
                <Detail>Electrical</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[3] && (
              <FeaturesWrapper>
                <Label>Power Sockets</Label>
                <Detail>{features?.power_sockets}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[4] && (
              <FeactureWrapper onClick={() => handleClose(4)}>
                <Detail>Entertainment & Communications</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[4] && (
              <FeactureWrapper onClick={() => handleOpen(4)}>
                <Detail>Entertainment & Communications</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[4] && (
              <FeaturesWrapper>
                <Label>Audio System</Label>
                <Detail>{features?.audio_system}</Detail>
                <Label>Bluetooth</Label>
                <Detail>{features?.bluetooth}</Detail>
                <Label>Connections</Label>
                <Detail>{features?.connections}</Detail>
                <Label>Media Control</Label>
                <Detail>{features?.media_control}</Detail>
                <Label>Mobile Integration</Label>
                <Detail>{features?.mobile_integration}</Detail>
                <Label>Screen</Label>
                <Detail>{features?.screen}</Detail>
                <Label>Speakers</Label>
                <Detail>{features?.speakers}</Detail>
              </FeaturesWrapper>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-y-20px w-full">
          <div className="">
            {currentFeatures[5] && (
              <FeactureWrapper onClick={() => handleClose(5)}>
                <Detail>Interior</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[5] && (
              <FeactureWrapper onClick={() => handleOpen(5)}>
                <Detail>Interior</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[5] && (
              <FeaturesWrapper>
                <Label>Luxury Trim</Label>
                <Detail breakLine>{features?.luxury_trim}</Detail>
                <Label>Seat Upholstery</Label>
                <Detail>{features?.seat_upholstery}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[6] && (
              <FeactureWrapper onClick={() => handleClose(6)}>
                <Detail>Lights & Windows</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[6] && (
              <FeactureWrapper onClick={() => handleOpen(6)}>
                <Detail>Lights & Windows</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[6] && (
              <FeaturesWrapper>
                <Label>Headlights</Label>
                <Detail>{features?.headlights}</Detail>
                <Label>Power Windows</Label>
                <Detail>{features?.power_windows}</Detail>
                <Label>Rear View Mirrors</Label>
                <Detail>{features?.rear_view_mirror}</Detail>
                <Label>Wipers</Label>
                <Detail>{features?.wipers}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[7] && (
              <FeactureWrapper onClick={() => handleClose(7)}>
                <Detail>Safety & Security</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[7] && (
              <FeactureWrapper onClick={() => handleOpen(7)}>
                <Detail>Safety & Security</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[7] && (
              <FeaturesWrapper>
                <Label>Airbags</Label>
                <Detail>{features?.airbags}</Detail>
                <Label>Collision Warning System</Label>
                <Detail>{features?.collision_warning_system}</Detail>
                <Label>Driver Assistance</Label>
                <Detail>{features?.driver_assistance}</Detail>
                <Label>Emergency</Label>
                <Detail>{features?.emergency}</Detail>
                <Label>Isofix</Label>
                <Detail>{features?.isofix}</Detail>
                <Label>Seatbelts</Label>
                <Detail>{features?.seatbelts}</Detail>
                <Label>Vehicle Control</Label>
                <Detail>{features?.vehicle_control}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[8] && (
              <FeactureWrapper onClick={() => handleClose(8)}>
                <Detail>Seating</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[8] && (
              <FeactureWrapper onClick={() => handleOpen(8)}>
                <Detail>Seating</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[8] && (
              <FeaturesWrapper>
                <Label>Second Row Seats</Label>
                <Detail>{features?.second_row_seats}</Detail>
                <Label>Front Row Seats - Driver</Label>
                <Detail>{features?.front_row_seats_driver}</Detail>
                <Label>Front Row Seats - Passenger</Label>
                <Detail>{features?.front_row_seats_passenger}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[9] && (
              <FeactureWrapper onClick={() => handleClose(9)}>
                <Detail>Steering</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[9] && (
              <FeactureWrapper onClick={() => handleOpen(9)}>
                <Detail>Steering</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[9] && (
              <FeaturesWrapper>
                <Label>Power Steering</Label>
                <Detail>{features?.power_steering}</Detail>
                <Label>Steering Wheel</Label>
                <Detail>{features?.steering_wheel}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[10] && (
              <FeactureWrapper onClick={() => handleClose(10)}>
                <Detail>Wheels</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[10] && (
              <FeactureWrapper onClick={() => handleOpen(10)}>
                <Detail>Wheels</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[10] && (
              <FeaturesWrapper>
                <Label>Spare Wheel</Label>
                <Detail>{features?.spare_wheel}</Detail>
              </FeaturesWrapper>
            )}
          </div>
          <div className="">
            {currentFeatures[11] && (
              <FeactureWrapper onClick={() => handleClose(11)}>
                <Detail>Colors</Detail>
                <FontAwesomeIcon icon={faMinus} />
              </FeactureWrapper>
            )}
            {!currentFeatures[11] && (
              <FeactureWrapper onClick={() => handleOpen(11)}>
                <Detail>Colors</Detail>
                <FontAwesomeIcon icon={faPlus} />
              </FeactureWrapper>
            )}
            {currentFeatures[11] && (
              <FeaturesWrapper>
                <Label>Available in</Label>
                <Detail>{features?.colors}</Detail>
              </FeaturesWrapper>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarFeatures;
