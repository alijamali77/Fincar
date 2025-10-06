import Title2_1 from "../Common/Typography/Title2_1";
import OtherModels from "./OtherModels";
import SimilarModels from "./SimilarModels";

function Others({ similarModels,otherModel}) {

  return (
    <div className="bg-brandGray-50 py-60px lg:py-90px ">
      <div className="container flex flex-col gap-40px">
        <Title2_1 className="text-brandBlue">Check out other models</Title2_1>
        <OtherModels otherModel={otherModel}/>
        <SimilarModels similarModels={similarModels} />
      </div>
    </div>
  );
}

export default Others;
