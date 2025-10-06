function Title({ className, ViewQuote }) {
  return (
    <div className={className}>
      <h1 className="text-28px leading-36px text-brandBlue font-semibold lg:text-57px  lg:leading-64px lg:tracking-0.25 ">
        {ViewQuote
          ? "Your Customised Novated Lease Quote"
          : "Your Novated Lease Quote"}
      </h1>
    </div>
  );
}

export default Title;
