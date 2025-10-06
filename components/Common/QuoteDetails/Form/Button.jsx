function Button({ type, disabled, onClick, children, className }) {
  const button = () => {
    switch (type) {
      case "export":
        return (
          <button
            disabled={disabled}
            onClick={onClick}
            className={`${className} bg-brandBlue  hover:bg-brandBlue-300 hover:shadow-brandButton active:shadow-none tracking-0.1   cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-full`}
          >
            {children}
          </button>
        );
        break;
      case "update":
        return (
          <button
            onClick={onClick}
            disabled={disabled}
            className={` rounded-4px order-2 text lg:order-1 tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px py-10px w-full ${disabled ? "cursor-not-allowed " : "hover:bg-gray-100 "}`}
          >
            {children}
          </button>
        );
        break;
      case "send":
        return (
          <button
            disabled={disabled}
            onClick={onClick}
            className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none tracking-0.1 order-1 lg:order-2  cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
          >
            {children}
          </button>
        );
        break;
    }
  };
  return <>{button()}</>;
}

export default Button;
