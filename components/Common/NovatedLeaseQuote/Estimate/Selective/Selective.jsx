import styled from "@emotion/styled";

function Selective({
  handleSelect,
  isOpen,
  DetailsCar,
  options,
  setOptionPay,
  setOptionSave,
  term_of_lease,
}) {
  const Ul = styled.ul`
    position: absolute;
    width: 100%;
    z-index: 20;
    padding-top: 0.5rem /* 8px */;
    padding-bottom: 0.5rem /* 8px */;
    border-radius: 4px;
    --tw-bg-opacity: 1;
    background-color: rgb(255 255 255 / var(--tw-bg-opacity));
    --tw-border-opacity: 1;
    border-color: rgb(209 213 219 / var(--tw-border-opacity));
    --tw-text-opacity: 1;
    color: rgb(114 120 126 / var(--tw-text-opacity));
    font-size: 16px;
    box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.3);
  `;
  const Li = styled.li`
  padding-left: 0.75rem/* 12px */;
    padding-right: 0.75rem/* 12px */;
    padding-top: 0.5rem/* 8px */;
    padding-bottom: 0.5rem/* 8px */;
    cursor: pointer;
    box-shadow: 0px 2px 6px 2px rgba(0, 0, 0, 0.15):
    &:hover {
      color: white;
    }

  `;

  const overLife = term_of_lease
    ? `Over ${term_of_lease} years of lease`
    : "Over 5 years of lease";

  const handleSelectFields = () => {
    switch (DetailsCar) {
      case "Per week":
        return (
          isOpen && (
            <Ul>
              <Li
                className={`hover:bg-gray-100  ${
                  options === "Per fortnight" ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect("Per fortnight");
                  setOptionPay("fortnight");
                }}
              >
                Per fortnight
              </Li>
              <Li
                className={`hover:bg-gray-100  ${
                  options === "Per week" ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect("Per week");
                  setOptionPay("week");
                }}
              >
                Per week
              </Li>
              <Li
                className={`hover:bg-gray-100 ${
                  options === "Per month" ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect("Per month");
                  setOptionPay("month");
                }}
              >
                Per month
              </Li>
              <Li
                className={`hover:bg-gray-100 ${
                  options === "Per year" ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect("Per year");
                  setOptionPay("year");
                }}
              >
                Per year
              </Li>
            </Ul>
          )
        );
        break;
      case "Per year":
        return (
          isOpen && (
            <Ul className="absolute w-full z-20 py-2 rounded-4px bg-white border border-gray-300 shadow-Light text-brandZinc-500 text-16px">
              <Li
                className={`hover:bg-gray-100 ${
                  options === overLife ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect(overLife);
                  setOptionSave("overLife");
                }}
              >
                {overLife}
              </Li>
              <Li
                className={`hover:bg-gray-100 ${
                  options === "Per year" ? "bg-brandIndigo" : ""
                }`}
                onClick={() => {
                  handleSelect("Per year");
                  setOptionSave("year");
                }}
              >
                Per year
              </Li>
            </Ul>
          )
        );
        break;
    }
  };
  return handleSelectFields();
}

export default Selective;
