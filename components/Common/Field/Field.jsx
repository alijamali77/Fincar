function Field({ name, children }) {
  return (
    <div className="flex flex-wrap justify-start gap-10px capitalize">
      <span className="text-16px font-semibold tracking-0.15  text-brandBlack">
        {name}:
      </span>
      <span className="text-16px font-normal text-brandZinc-500  tracking-0.5 ">
        {children}
      </span>
    </div>
  );
}

export default Field;
