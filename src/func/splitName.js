function splitName(name) {
  let firstName, lastName;

  if (typeof name === "string") {
    [firstName, lastName] = name.split(" ");
  }
  return [firstName, lastName];
}

export default splitName;
