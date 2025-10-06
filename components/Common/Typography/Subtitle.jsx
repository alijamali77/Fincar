function Subtitle({ className, children }) {
  return (
    <p
      className={`${className} text-brandZinc-500 text-16px font-normal font-roboto tracking-0.5 `}
    >
      {children}
    </p>
  );
}

export default Subtitle;
