import React from "react";
import { Dialog, DialogHeader, DialogBody, DialogFooter, IconButton } from "@material-tailwind/react";
import { Close } from "@mui/icons-material";

export default function ContentModal({ open, onClose, title, children }) {
  return (
    <Dialog
      open={open}
      handler={onClose}
      size="lg"
      className="z-50 p-20px bg-brandWhite w-7/12 max-w-[900px] rounded-8px shadow-light gap-30px flex flex-col"
      animate={{
        mount: { scale: 1, y: 0 },
        unmount: { scale: 0.9, y: -100 },
      }}
    >
      <DialogHeader className="flex justify-between items-center">
        {title}
        <IconButton
          color="blue-gray"
          size="sm"
          variant="text"
          onClick={onClose}
        >
          <Close />
        </IconButton>
      </DialogHeader>
      <DialogBody className="overflow-y-auto max-h-[70vh]">
        {children}
      </DialogBody>
    </Dialog>
  );
}