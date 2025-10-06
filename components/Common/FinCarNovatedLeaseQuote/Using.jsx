function Using({ children, textUsing,className }) {
  return (
    <div className={`flex flex-col gap-20px justify-center items-center ${className}`}>
      <h6 className="text-16px font-normal tracking-0.5 text-brandBlack-500 text-center">
        {textUsing}
      </h6>
      <div className="text-24px font-semibold leading-32px text-brandBlue text-center">
        {children}
      </div>
    </div>
  );
}

export default Using;
