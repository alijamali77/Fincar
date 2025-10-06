import Text1 from "../Typography/Text1";
import Text3 from "../Typography/Text3";

function TitleAdminEnquiry({data}) {
  return (
    <div className="flex flex-col gap-4 items-center mb-4 lg:flex-row lg:justify-between w-full">
      <Text1 className="text-brandBlue">Enquiry #{data?.id}</Text1>
      <Text3 className="text-brandZinc-500">Sent on: {data?.created_at}</Text3>
    </div>
  );
}

export default TitleAdminEnquiry;
