import Title from "./IncludedSercvices/Title";
import Services from "./IncludedSercvices/Services";
import Button from "../Common/Button";

function IncludedServices({ children }) {
  return (
    <div className="flex flex-col gap-30px items-center w-full">
      <div className="flex flex-col gap-30px w-full">
        <Title className="text-center" />
        <div className="grid grid-cols-1 grid-rows-6 gap-10px lg:grid-cols-3 lg:grid-rows-2">
          <Services>Fuel</Services>
          <Services>Registration</Services>
          <Services>Servicing</Services>
          <Services>Roadside Assistance</Services>
          <Services>Tyre Replacement</Services>
          <Services>Insurance</Services>
        </div>
      </div>
      {children}
    </div>
  );
}

export default IncludedServices;
