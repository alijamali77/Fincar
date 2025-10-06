import Spend2 from "./Estimate/Spend2";
import { saveAs } from "file-saver";
import ImageFBT from "./ImageFBT";

function Estimate2({ data }) {
  const handleDownloadPdf = () => {
    fetch("/api/Pdf")
      .then((res) => res.blob())
      .then((blob) => {
        // const url = window.URL.createObjectURL(blob);
        // const a = document.createElement("a");
        // a.href = url;
        // a.download = "pdkf.pdf";
        // document.body.appendChild(a);
        // a.click();
        // a.remove();
        saveAs(blob, "myquote.pdf");
      });
  };
  return (
    <div className="flex flex-col gap-10px relative">
      <div className="bg-brandGray-50 rounded-8px p-30px flex flex-col gap-30px w-full ">
        <Spend2 data={data} />
        <div className="w-full">
          <p className="text-12px  font-normal text-brandZinc-500 leading-16px text-center">
            Estimate includes finance, insurance, fuel and running costs.
          </p>
        </div>
      </div>
      <ImageFBT is_fbt={data?.is_fbt} />
    </div>
  );
}

export default Estimate2;
