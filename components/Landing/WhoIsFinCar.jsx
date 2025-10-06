import Img from "./WhoIsFinCar/Img";
import Title from "./WhoIsFinCar/Title";
import WhoIsFinCarInfo from "./WhoIsFinCar/WhoIsFinCarInfo";
import styled from "@emotion/styled";
import Name from "./WhoIsFinCar/Name";
import Styles from "./WhoIsFinCar/WhoIsFinCar.module.css"

function WhoIsFinCar() {

  const Div = styled.div`
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    width: 225px;
  `;
  return (
    <div className="bg-brandWhite w-full py-30px px-0  sm:px-20px md:px-20px  lg:py-90px xl:py-90px 2xl:py-90px ">
      <div className="container flex flex-col  px-0 lg:px-6 xl:px-6 2xl:px-6 items-center justify-center">
        <Title />
        <WhoIsFinCarInfo />
        <div className={Styles.teams}>
          <div className={Styles.team}>
            <Img src="/img/Team/team1-min.png" alt="Catherine"/>
            <Name >Catherine</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team2-min.png" alt="David"/>
            <Name >David</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team3-min.png" alt="Ellie"/>
            <Name >Ellie</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team4-min.png" alt="Treya"/>
            <Name >Treya</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team5-min.png" alt="Karen"/>
            <Name >Karen</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team6-min.png" alt="Nicholas"/>
            <Name >Nicholas</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team7-min.png" alt="Nic"/>
            <Name >Nic</Name>
          </div>
          <div className={Styles.team}>
            <Img src="/img/Team/team8-min.png" alt="Ria"/>
            <Name >Ria</Name>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhoIsFinCar;
