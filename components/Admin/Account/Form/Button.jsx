function Button({ type, disabled, onClick, children }) {
  return (
    <>
      <button
        disabled={disabled}
        onClick={onClick}
        className={` ${disabled ? "cursor-not-allowed opacity-50" :"hover:bg-gray-100"}  rounded-4px order-2 text lg:order-1 tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-full`}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
