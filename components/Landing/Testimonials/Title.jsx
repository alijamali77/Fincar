function Title({ title }) {
  return (
    <h1 className="text-center text-brandBlue text-28px leading-36px lg:text-36px  font-semibold font-roboto w-full flex justify-center">
      {title ? (
        <span className="max-w-[600px] block">{title}</span>
      ) : (
        "Here’s what some of our customers had to say..."
      )}
    </h1>
  );
}

export default Title;
