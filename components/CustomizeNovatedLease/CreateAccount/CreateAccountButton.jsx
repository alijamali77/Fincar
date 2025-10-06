function Button({ className, onClick,text }) {
  return (
    <div className={className}>
      <button
        onClick={onClick}
        className=" text-center px-6 py-2.5 bg-brandYellow shadow-brandYellow active:shadow-none w-2/3 text-white text-14px font-extrabold font-roboto rounded-4px hover:bg-brandYellow-600 hover:shadow-brandButton capitalize"
      >
        {text}
      </button>
    </div>
  );
}

export default Button;
