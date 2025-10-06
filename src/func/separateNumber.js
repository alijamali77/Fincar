const separateNumber = (number) => {
  if (!number) return ""; // Return an empty string if input is falsy

  let value = number.toString().replace(/[^0-9.]/g, "");

  // Remove leading zeros if followed by a digit
  value = value.replace(/^0+(?=\d)/, "");

  const decimalCount = (value.match(/\./g) || []).length;

  if (decimalCount > 1) {
    if (value.endsWith(".")) {
      value = value.slice(0, -1);
    } else {
      // Remove extra decimal points if there are more than one
      value = value.replace(/(?<=\d)\.(?=.*\.\d)/g, "");
    }
  }

  const [number1, number2] = value.split(".");

  if (!number1 && !number2 && value.includes(".")) {
    return "0."; // Special case: only a decimal point
  }

  if (number2) {
    // Format with thousands separator
    const formattedNumber1 = number1.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return `${formattedNumber1}.${number2}`;
  } else {
    // Format without decimal part
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
};

export default separateNumber;
