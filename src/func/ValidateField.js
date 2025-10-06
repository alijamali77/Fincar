import removeSign from "./removeSign";

function ValidateField(type = "input", field, regex = null, options = {}) {
  if (!field) {
    return { valid: false, message: `The ${type} cannot be empty.` };
  }

  if (regex) {
    const flags = options.caseInsensitive ? "i" : "";
    const pattern = new RegExp(regex, flags);

    if (!pattern.test(field)) {
      return {
        valid: false,
        message: `Please enter a valid ${type}.`,
      };
    }
  }

  switch (type) {
    case "Price":
      if (removeSign(field) !== null && removeSign(field) < 1) {
        return {
          valid: false,
          message: `The price cannot be less than 1 dollar.`,
        };
      } else if (removeSign(field) !== null && removeSign(field) > 2000000) {
        return {
          valid: false,
          message: `The price amount should not exceed 2 million dollars.`,
        };
      }
    case "Average annual KMs":
      if (removeSign(field) !== null && removeSign(field) < 1) {
        return {
          valid: false,
          message: `The average annual KMs cannot be less than 1 KM.`,
        };
      } else if (removeSign(field) !== null && removeSign(field) > 999999) {
        return {
          valid: false,
          message: `The average annual KMs amount should not exceed 999,999 KMs.`,
        };
      }
      break;
    case "Salary":
      if (removeSign(field) !== null && removeSign(field) < 1) {
        return {
          valid: false,
          message: `The salary cannot be less than 1 dollar.`,
        };
      } else if (removeSign(field) !== null && removeSign(field) > 2000000) {
        return {
          valid: false,
          message: `The salary amount should not exceed 2 million dollars.`,
        };
      }
      break;
  }

  return { valid: true, message: "Input is valid." };
}

export default ValidateField;
