import Button from "../Common/Button";
import CarImage from "../Common/CarImage";
import Text3 from "../Common/Typography/Text3";
import Link from "next/link";

function ModelCard(props) {

  const handleScroll = (id, name) => {

    props.setIsScroll(true)

    props.setFormData((prev) => ({
      ...prev,
      variant:"",
      idVariant:"",
      model: name,
      idModel: id,
    }));

  };

  return (
    <div className="rounded-8px shadow-Elevation  flex flex-col justify-between bg-white w-full">
      <div>
        <CarImage src={props?.image} className="rounded-8px" />
        <div className="p-4 space-y-4 ">
          <Text3 className="text-brandBlue text-center">{props?.full_name}</Text3>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-2">
        <Button className="bg-brandYellow text-white">
          <Link href={`/novated-lease-calculator/novated-lease/${props?.make}/${props?.slug}`}>
            See More
          </Link>
        </Button>
        <Button
          className="border border-brandBlue text-brandBlue"
          onClick={() => handleScroll(props?.id, props?.name)}>
          Start Instant Quote
        </Button>
      </div>
    </div>
  );
}

export default ModelCard;
