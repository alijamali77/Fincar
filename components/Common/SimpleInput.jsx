function SimpleInput({
  className,
  onChange,
  value,
  placeholder,
  type,
  autocomplete,

  inputMode,
  name,
}) {
  return (
    <input
      className={`outline-none rounded-4px   p-2.5 ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autocomplete={autocomplete}
      name={name}
      type={type}
      inputMode={inputMode}
    />
  );
}

export default SimpleInput;
