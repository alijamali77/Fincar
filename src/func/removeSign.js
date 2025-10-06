const removeSign = (number) => {
  if (number) {
    return number.replace(/[$,%]|KM\b/g, "");
  } else {
    return null
  }
};

export default removeSign;
