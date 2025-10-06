function NovatedLeaseInfo({ title }) {
  return (
    <h1 className="text-center text-32px lg:text-36px leading-40px font-semibold font-roboto">
      {title
        ? title
        : "What is a fully maintained Novated Lease and why would I consider getting one?"}
    </h1>
  );
}

export default NovatedLeaseInfo;
