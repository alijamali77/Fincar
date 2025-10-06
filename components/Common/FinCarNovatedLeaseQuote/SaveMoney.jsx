import PlainImg from "../PlainImg";

function SaveMoney({ children }) {
  return (
    <div className=" rounded-full tracking-0.15 bg-brandIndigo flex flex-col justify-center items-center gap-10px">
      <div className="flex justify-center items-start gap-10px p-10px">
        <div className="flex items-center justify-center pt-2">
          <PlainImg src="/img/Icon/task_alt.svg" className="w-24px h-24px " />
        </div>
        <div className="text-22px font-semibold tracking-0.15 text-brandBlue text-center">
          {children}
          <p className="text-16px font-normal tracking-0.5 text-brandBlue text-center">
            over the the car loan
          </p>
        </div>
      </div>
    </div>
  );
}

export default SaveMoney;
