import NovatedLeaseInfo from "./Benefits/NovatedLeaseInfo";
import Img from "./Benefits/Img";
import Title from "./Benefits/Title";
import Description from "./Benefits/Description";

function Benefits({children}) {
  return (
    <div className="bg-brandSky  w-full flex flex-col justify-center items-center py-60px lg:py-90px  ">
      <div className="container text-brandWhite-100">
        <div className="mb-38px ">
          <NovatedLeaseInfo title={children}/>
        </div>
        <div className="grid  justify-center gap-40px md:gap-20px md:grid-cols-3  lg:gap-40px lg:grid-cols-3 ">
          <div className="w-full flex flex-col space-y-10px ">
            <Img src={"/img/Benefits/IncomeTaxSavings.png"} alt="income-tax"/>
            <Title>You save on income tax</Title>
            <Description>
              Because the repayments are drawn from your pre-tax salary, that
              means you'll have a lower taxable income
            </Description>
          </div>
          <div className="w-full flex flex-col space-y-10px">
            <Img src={"/img/Benefits/FleetDiscounts.png"} alt="fleet-discounts"/>
            <Title>You save on fleet discounts</Title>
            <Description>
              You leverage the national buying power of FinCar, which means you
              get the wholesale prices that you normally wouldn't get
            </Description>
          </div>
          <div className="w-full flex flex-col space-y-10px">
            <Img src={"/img/Benefits/GSTSavings.png"} alt="GST"/>
            <Title>You save on GST</Title>
            <Description>
              You pay no GST on the vehicle purchase price, fuel, service,
              registration, repair costs, and even insurance. You can save over
              10 cents per litre on fuel each time you fill up. That's a $12
              saving on a 60-litre tank.
            </Description>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefits;
