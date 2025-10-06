function Title({ className, isPartner }) {
  return (
    <div className={className}>
      <h1 className=" text-center text-white text-24px font-semibold font-roboto leading-32px">
        {!isPartner
          ? "Create a new account to save, compare and customize this quote"
          : "Want to dig deeper?  Save, Compare and Customize this Quote"}
      </h1>
    </div>
  );
}

export default Title;
