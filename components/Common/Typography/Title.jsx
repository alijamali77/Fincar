function Title({ children, className,responsive,style }) {
  return (
    <h1 className={`   font-semibold text-center ${responsive ? "text-28px lg:text-57px ": "text-45px"} leading-52px ${className}`} style={style}>
      {children}
    </h1>
  );
}

export default Title;
