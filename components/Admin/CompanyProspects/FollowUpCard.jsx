import Button from "@/components/Common/Button";
import { useState } from "react";
import { useSetFollowupDate, useClearFollowupDate } from "@/src/hooks/companyProspectMutations";
import toast from "react-hot-toast";

export default function FollowUpCard({ prospectId }) {
  const [followup, setFollowup] = useState("");

  const setFU = useSetFollowupDate();      // ← طبق هوک فعلی‌ات ورودی ندارد
  const clearFU = useClearFollowupDate();  // ← طبق هوک فعلی‌ات ورودی ندارد

  const handleError = (error) => {
    const errorData = error?.response?.data;
    if (errorData?.data) {
      const firstKey = Object.keys(errorData.data || {})[0];
      const arr = errorData.data?.note_body || errorData.data?.[firstKey];
      if (Array.isArray(arr) && arr[0]) {
        toast.error(arr[0]);
      } else {
        toast.error("An error occurred!");
      }
    } else {
      toast.error("Unknown error");
    }
  };

  const onSetFollowup = () => {
    if (!followup) return;
    const dateOnly = followup.slice(0, 10);
    setFU.mutate(
      { id: prospectId, followup_date: dateOnly },
      {
        onSuccess: () => {
          toast.success("Follow-up set");
          setFollowup("");
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("prospect-followup-updated", { detail: { id: prospectId } })
            );
          }
        },
        onError: (e) => handleError(e),   // ✅ این‌طوری
      }
    );
  };

  const onClearFollowup = () => {
    clearFU.mutate(
      { id: prospectId },
      {
        onSuccess: () => {
          toast.success("Follow-up cleared");
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("prospect-followup-updated", { detail: { id: prospectId } })
            );
          }
        },
        onError: (e) => handleError(e),   // ✅ این‌طوری
      }
    );
  };

  return (
    <div className="bg-white border rounded-md p-4">
      <h4 className="font-semibold mb-3">Follow-up</h4>
      <div className="flex flex-col gap-2">
        <input
          type="date"
          className="border rounded-md p-2"
          value={followup}
          onChange={(e) => setFollowup(e.target.value)}
        />
        <div className="flex gap-2">
          <Button className="bg-brandBlue text-white" onClick={onSetFollowup} disabled={!followup || setFU.isLoading}>
            Set follow-up
          </Button>
          <Button className="bg-white text-brandBlue border border-brandBlue" onClick={onClearFollowup} disabled={clearFU.isLoading}>
            Clear follow-up
          </Button>
        </div>
      </div>
    </div>
  );
}
