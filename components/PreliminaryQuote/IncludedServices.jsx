import Title from "./IncludedSercvices/Title";
import Services from "./IncludedSercvices/Services";

function IncludedServices() {
  return (
    <div className="">
      <div className="flex flex-col gap-30px my-30px lg:mb-60px">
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
    </div>
  );
}

export default IncludedServices;
