function validatePostcode(field, regex = null, options = {}) {
    if (!field) {
      return { valid: false, message: "The postcode cannot be empty." };
    }
  
    if (regex) {
      const flags = options.caseInsensitive ? "i" : "";
      const pattern = new RegExp(regex, flags);
  
      if (!pattern.test(field)) {
        return {
          valid: false,
          message: `Please enter a valid postcode.`,
        };
      }
    }
  
    if (field?.length < 4) {
      return {
        valid: false,
        message: "The postcode must be at least 4 characters long",
      };
    }
  
    return { valid: true, message: "Postcode is valid." };
  }
  
  export default validatePostcode;
  