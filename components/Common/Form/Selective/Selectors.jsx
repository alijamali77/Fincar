function Selectors({
  handleSelect,
  isOpen,
  className,
  makes,
  models,
  variants,
  formData,
  placeholder,
  value,
  term_of_lease,
  values,
}) {
  const overLife = term_of_lease
    ? `Over ${term_of_lease} years of lease`
    : "Over 5 years of lease";

  const employerType = [
    "Corporations",
    "Small businesses",
    "Non-profit organizations",
    "Government agencies",
  ];
  const termOfLease = [1, 2, 3, 4, 5];
  const youPay = ["Per fortnight", "Per week", "Per month", "Per year"];
  const youSave = [overLife, "Per year"];

  const renderOptions = (data, handleClick) => {
    
    return (
      <ul className=" w-full z-20 py-2 rounded-4px bg-white border border-gray-300 shadow-Light text-brandZinc-500 text-16px max-h-52 overflow-y-auto">
        {data &&
          data.map((item) => (
            <li
              onClick={() => {
                item.name ? handleClick(item.name, item.id) : handleClick(item);
              }}
              className="px-3 py-2 hover:bg-brandIndigo  cursor-pointer"
            >
              {item.name || item}
            </li>
          ))}
      </ul>
    );
  };
  const renderOptions2 = (data, handleClick, handleOption) => {

    return (
      <ul className=" w-full z-20 py-2 rounded-4px bg-white border border-gray-300 shadow-Light text-brandZinc-500 text-16px max-h-52 overflow-y-auto">
        {data?.map((item) => (
          <li
            onClick={() => {
              item.id ? handleClick(item.name,item.id) : handleClick(item);
            }}
            className={`px-3 py-2 hover:bg-gray-100  cursor-pointer ${
              value === (item.name || item) ? "bg-brandIndigo" : ""
            }`}
          >
            {item.name || item}
          </li>
        ))}
      </ul>
    );
  };

  const handleSelectItems = () => {
    if (formData?.is_new) {
      switch (placeholder) {
        case "Make":
          return isOpen && renderOptions(makes, handleSelect);
          break;
        case "Model":
          return isOpen && formData.make && renderOptions(models, handleSelect);
          break;
        case "Variant":
          return (
            isOpen && formData.model && renderOptions(variants, handleSelect)
          );
          break;
      }
    } else {
      switch (placeholder) {
        case "Make":
          return isOpen && renderOptions(makes, handleSelect);
          break;
        case "Model":
          return isOpen && formData.make && renderOptions(models, handleSelect);
          break;
        case "Employer Type":
          return isOpen && renderOptions(employerType, handleSelect);
          break;
        case "Term of lease (years)":
          return isOpen && renderOptions(termOfLease, handleSelect);
          break;
        case "You pay":
          return isOpen && renderOptions2(youPay, handleSelect);
          break;
        case "You save":
          return isOpen && renderOptions2(youSave, handleSelect);
          break;
        default:
          return isOpen && renderOptions2(values, handleSelect);
          break;
      }
    }
  };

  return <div className={className}>{handleSelectItems()}</div>;
}

export default Selectors;
