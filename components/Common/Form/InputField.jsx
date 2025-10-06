import Input from "./Input1";
import Selectives from "./Selective/SelectiveMake";

function InputField({ type, DetailsCar, placeholder, dataLanding }) {
  const handleInput = () =>
    type === "Selective" ? (
      <Selectives DetailsCar={DetailsCar} />
    ) : (
      <Input placeholder={placeholder} type={type} dataLanding />
    );

  return <>{handleInput()}</>;
}

export default InputField;
