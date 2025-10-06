import { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Input,
  Typography,
} from "@material-tailwind/react";
import ErroMessage from "@/components/Common/ErrorMessage";

export default function OTPVerificationModal({
                                               open,
                                               handleClose,
                                               handleVerify,
                                               resendOTP,
                                               isLoading,
                                               error
                                             }) {
  const [otp, setOtp] = useState("");
  const [localError, setLocalError] = useState("");
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let timer;
    if (open && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [countdown, open]);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setOtp("");
      setLocalError("");
      setCountdown(60);
      setCanResend(false);
    }
  }, [open]);

  const handleResendClick = () => {
    resendOTP();
    setCanResend(false);
    setCountdown(60);
  };

  const handleSubmit = () => {
    if (!otp || otp.length < 4) {
      setLocalError("Please enter a valid OTP");
      return;
    }
    setLocalError("");
    handleVerify(otp);
  };

  return (
      <Dialog open={open} handler={handleClose} size="xs">
        <DialogHeader className="text-center justify-center text-brandBlue">
          OTP Verification
        </DialogHeader>
        <DialogBody className="flex flex-col items-center gap-4">
          <Typography className="text-center mb-2">
            Please enter the verification code sent to your phone
          </Typography>

          <Input
              type="text"
              label="OTP Code"
              value={otp}
              onChange={(e) => {
                // Only allow numbers and limit to 6 characters
                const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
                setOtp(value);
                if (localError) setLocalError("");
              }}
              className="w-full"
              containerProps={{ className: "w-full max-w-[250px]" }}
          />

          {localError && <ErroMessage>{localError}</ErroMessage>}
          {error && <ErroMessage>{error}</ErroMessage>}

          <div className="text-sm text-gray-600 mt-2">
            {canResend ? (
                <button
                    onClick={handleResendClick}
                    className="text-brandBlue underline"
                    disabled={isLoading}
                >
                  Resend OTP
                </button>
            ) : (
                <span>Resend OTP in {countdown} seconds</span>
            )}
          </div>
        </DialogBody>
        <DialogFooter className="flex justify-center">
          <Button
              variant="filled"
              color="blue"
              onClick={handleSubmit}
              disabled={isLoading}
              className="bg-brandBlue"
          >
            {isLoading ? "Verifying..." : "Verify"}
          </Button>
        </DialogFooter>
      </Dialog>
  );
}