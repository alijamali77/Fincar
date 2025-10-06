import Modal from "react-modal";
import Button from "@/components/Common/Button";

const styles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    inset: 0,
    background: "transparent",
    border: "none",
  },
};

export default function ConfirmActionModal({
  open,
  onClose,
  title = "Confirm",
  message = "Are you sure?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  confirmClass = "bg-brandYellow text-white",
  cancelClass = "bg-white text-brandBlue border border-brandBlue",
}) {
  return (
    <Modal isOpen={open} onRequestClose={onClose} style={styles} ariaHideApp={false}>
      <div className="bg-white p-6 rounded-8px shadow-light border max-w-[520px] w-full">
        <h3 className="text-xl font-bold text-brandBlue mb-1">{title}</h3>
        <p className="text-brandZinc-500 mb-5">{message}</p>
        <div className="flex gap-3 flex-col sm:flex-row">
          <Button className={confirmClass} onClick={onConfirm}>{confirmText}</Button>
          <Button className={cancelClass} onClick={onClose}>{cancelText}</Button>
        </div>
      </div>
    </Modal>
  );
}
