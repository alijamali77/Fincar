function Field2({ name, children }) {
  return (
    <div className="h-[2vw] flex items-center">
      {/* <span className="text-16px font-semibold tracking-0.15 text-brandBlack">
        {name}:
        <span className="text-16px font-normal text-brandZinc-500 tracking-0.5 ml-10px">
          {children}
        </span>
      </span> */}
      <span className="text-[1vw] font-semibold  text-brandBlack ">
        {name}:
        <span className="text-[1vw] font-normal text-brandZinc-500  ml-[0.7vw]">
          {children}
        </span>
      </span>
    </div>
  );
}

export default Field2;
