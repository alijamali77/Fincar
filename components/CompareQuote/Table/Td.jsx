import Text4 from "@/components/Common/Typography/Text4";
import Text4Bold from "@/components/Common/Typography/Text4Bold";
import Text5 from "@/components/Common/Typography/Text5";
import Text6 from "@/components/Common/Typography/Text6";

function Td({ className, children }) {
  return (
    <td className={`${className}`}>
      <div className="flex items-center justify-center  p-1.5">
        <Text4 className="text-brandZinc-500">{children}</Text4>
      </div>
    </td>
  );
}

export default Td;
