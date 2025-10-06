import CloseIcon from "../Icon/Close";
import { saveAs } from "file-saver";
import dynamic from "next/dynamic";
import PlainImg from "../Common/PlainImg";
import QuotePdf from "../Pdf/QuotePdf";
import { pdf } from "@react-pdf/renderer";

// const GeneratePdf = dynamic(() => import('./GeneratePDF'), { ssr: false });

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

function HeaderModal({ close, url, infoPdf, imageUrl }) {

  const handlePrintPdf = async () => {
    const blob = await pdf(<QuotePdf infoPdf={infoPdf} imageUrl={imageUrl} />).toBlob();
    const url = await URL.createObjectURL(blob);
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    document.body.appendChild(iframe);
    iframe.src = await url;
    iframe.onload = function () {
      iframe.contentWindow.print();
    };
  };

  return (
    <div className="bg-brandGray-200 flex flex-col justify-between gap-30px p-30px sm:flex-row sm:py-10px lg:px-[156px] ">
      <div
        onClick={() => close(true)}
        className="flex items-center justify-end gap-12px cursor-pointer lg:justify-center"
      >
        <CloseIcon color="white" className="" />
        <span className="text-white text-16px font-semibold tracking-0.15 hidden sm:inline-block">
          Close
        </span>
      </div>
      <div className="flex gap-30px  lg:gap-54px ">
        <PDFDownloadLink
          document={<QuotePdf infoPdf={infoPdf} imageUrl={imageUrl} />}
          fileName="Quote"
        >
          <div className="flex gap-12px cursor-pointer">
            <PlainImg src="/img/Icon/download.svg" />
            <span className="text-white text-16px font-semibold tracking-0.15">
              Download
            </span>
          </div>
        </PDFDownloadLink>

        <div onClick={handlePrintPdf} className="flex gap-12px cursor-pointer">
          <PlainImg src="/img/Icon/local_printshop.svg" className="" />
          <span className="text-white text-16px font-semibold tracking-0.15">
            Print
          </span>
        </div>
      </div>
    </div>
  );
}

export default HeaderModal;
