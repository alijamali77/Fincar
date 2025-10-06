import ModalLoading from "./ModalLoading";

function LoadPage({isLoading}) {
  return (
    <div className="bg-white min-h-screen border-b border-brandNeutral">
      <ModalLoading open={isLoading} close={isLoading} />
    </div>
  );
}

export default LoadPage;
