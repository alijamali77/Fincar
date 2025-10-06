
import Button from "../Common/Button";
import CarImage from "../Common/CarImage";
import Text3 from "../Common/Typography/Text3";


function VariantCard(props) {


  const handleScroll = (id, name) => {
    const element = document.getElementById("generateQuote");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      props.setFormData(prev => ({
        ...prev,
        variant:name,
        idVariant:id
      }));
    }
  };

  return (
    <div className="rounded-8px shadow-Elevation  flex flex-col justify-between bg-white">
      <div>
        <CarImage src={props?.image} className="rounded-8px w-full" />
        <div className="p-4 space-y-4 ">
          <Text3 className="text-brandBlue">{props?.variant_name}</Text3>
        </div>
      </div>
      <div className="p-4">
        <Button
          className="border border-brandBlue text-brandBlue"
          onClick={() => handleScroll(props?.id, props?.name)}
        >
          Start Instant Quote
        </Button>
      </div>
    </div>
  );
}

export default VariantCard;
