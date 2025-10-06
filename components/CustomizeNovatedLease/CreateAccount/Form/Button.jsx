function Button({ type, disabled, onClick, children, className, style }) {
  return (
    <>
      {type === "close" ? (
        <button
          onClick={onClick}
          className={`${className} rounded-4px order-2 text lg:order-1 tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-full`}
          style={style}
        >
          {children}
        </button>
      ) : (
        <button
          disabled={disabled}
          onClick={onClick}
          className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none tracking-0.1 order-1 lg:order-2  cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-full"
        >
          {children}
        </button>
      )}
    </>
  );
}

export default Button;
