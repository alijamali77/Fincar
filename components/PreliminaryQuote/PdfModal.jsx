import Modal from "react-modal";
import ResponsivePdf from "../Pdf/ResponsivePdf";
import HeaderModal from "./HeaderModal";
import { useEffect, useState } from "react";
import QuotePdf from "../Pdf/QuotePdf";
import dynamic from "next/dynamic";
import PlainImg from "../Common/PlainImg";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

const style = {
  content: {
    backgroundColor: "rgb(229 231 235)",
    width: "100%",
    padding: "0",
    margin: "0",
    height: "100%",
    margin: "0 auto",
    borderWidth: "0",
    inset: "0",
  },
};

function PdfModal({ open, close, url, imageUrl, infoPdf }) {

  return (
    <Modal isOpen={open} onRequestClose={close} style={style}>
      <HeaderModal close={close} url={url} infoPdf={infoPdf} imageUrl={imageUrl} />
      <section className="pt-30px pb-50px w-full gap-20px flex flex-col items-center justify-center">
        {/* <iframe src="/Pdf.pdf" width="1210" height="1685" className="z-20 w-full" ></iframe>  */}
        {/* <PlainImg src={blobUrl}/> */}
        <ResponsivePdf data={infoPdf} />
        {/* <PDFViewer className="w-[1210px] h-[1685px]">
          <QuotePdf infoPdf={infoPdf}  />
        </PDFViewer> */}
        {/* {<img src={url} className="w-4/5"/>} */}
      </section>
    </Modal>
  );
}

export default PdfModal;
