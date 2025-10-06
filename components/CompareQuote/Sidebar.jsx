import Text4Bold from "../Common/Typography/Text4Bold";
import Text5 from "../Common/Typography/Text5";
import Text6 from "../Common/Typography/Text6";
import CardCars from "./CardCars";
import ChooseSection from "./ChooseSection";

function Sidebar({quote1,quote2,setIdCompare,setRemoveModal,setChooseModal,}) {
  return (
    <div className="">
      <div className="p-1.5 border border-b-2 border-brandBlue-100 h-[36.5px] flex items-center justify-center">
        <Text4Bold className="text-brandBlue text-center">Vehicle</Text4Bold>
      </div>
      <div className="shadow-carCard">
        <CardCars
          data={quote1}
          remove={() => {
            setIdCompare(1), setRemoveModal(true);
          }}
          change={() => {
            setIdCompare(1), setChooseModal(true);
          }}
          isQuote2={quote2 ? true : false}
          id="quote1"
          setIdCompare={() => setIdCompare(1)}
        />
        {quote2 ? (
          <CardCars
            data={quote2}
            remove={() => {
              setIdCompare(2), setRemoveModal(true);
            }}
            change={() => {
              setIdCompare(2), setChooseModal(true);
            }}
            isQuote2={quote2 ? true : false}
            id="quote2"
            setIdCompare={() => setIdCompare(2)}
          />
        ) : (
          <ChooseSection setChooseModal={setChooseModal} setIdCompare={setIdCompare} />
        )}
      </div>
    </div>
  );
}

export default Sidebar;
