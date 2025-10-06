function ValidatePassword(field, regex = null, options = {}) {
  if (!field) {
    return { valid: false, message: "The password cannot be empty." };
  }

  if (regex) {
    const flags = options.caseInsensitive ? "i" : "";
    const pattern = new RegExp(regex, flags);

    if (!pattern.test(field)) {
      return {
        valid: false,
        message: `Please enter a valid password.`,
      };
    }
  }

  if (field?.length < 8) {
    return {
      valid: false,
      message: "The password must be at least 8 characters long",
    };
  }

  return { valid: true, message: "Password is valid." };
}

export default ValidatePassword;
