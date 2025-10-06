import Text4Bold from "../Common/Typography/Text4Bold";
import Text5 from "../Common/Typography/Text5";

function ChooseSection({setChooseModal,setIdCompare}) {
  return (
    <div className=" border border-gray-200 flex flex-col gap-2 items-center justify-center py-2 px-3 w-full h-[180px]">
      <Text5 className="font-semibold text-brandBlue text-center">
        Select a saved quote to compare
      </Text5>
      <button
        className="border border-brandBlue rounded-4px p-2 w-full flex gap-2 items-center justify-center"
        onClick={() => {
          setChooseModal(true), setIdCompare(1);
        }}
      >
        <span className="text-20px text-brandBlue font-thin leading-3">+</span>
        <Text4Bold className="text-brandBlue">Choose</Text4Bold>
      </button>
    </div>
  );
}

export default ChooseSection;
