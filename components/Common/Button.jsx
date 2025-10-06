function Button({ children, className, onClick,type ,disabled}) {
  return (
    <button
    type={type}
      onClick={onClick}
      disabled={disabled}
      className={` font-roboto px-24px h-50px  rounded-4px  tracking-0.1   text-14px  font-extrabold text-center  flex justify-center items-center w-full ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
