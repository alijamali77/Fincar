import Text4 from "@/components/Common/Typography/Text4";
import Text4Bold from "@/components/Common/Typography/Text4Bold";
import Text5 from "@/components/Common/Typography/Text5";
import Text6 from "@/components/Common/Typography/Text6";

function Th({children,className}) {
  return (
    <th className={`${className}`}>
      <div
        className="flex items-center justify-center  p-1.5 min-w-[0px] lg:min-w-[100px]"
        style={{
          width: "",
          // minWidth: "100px",
          // maxWidth: "230px",
        }}
      >
        <Text4Bold className="text-brandBlue text-left">{children}</Text4Bold>
      </div>
    </th>
  );
}

export default Th;
