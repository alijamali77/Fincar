import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Back from "@/components/Common/Back";
import ProspectSummaryCard from "@/components/Admin/CompanyProspects/ProspectSummaryCard";
import NotesBlock from "@/components/Admin/CompanyProspects/NotesBlock";
import { useRouter } from "next/router";
import React from "react";
import { Button, Dialog } from "@material-tailwind/react";
import {
  useDeleteCompanyProspect,
  useSetFollowupDate,
  useClearFollowupDate,
  pickFirstApiError,
  useCompanyProspectNotes,
} from "@/src/hooks/companyProspectMutations";
import toast from "react-hot-toast";
import { Clear } from "@mui/icons-material";
import ModalLoading from "@/components/Common/ModalLoading";
import LoadingResults from "@/components/Common/LoadingResults";

export default function ProspectDetailsPage() {
  const router = useRouter();
  const { id } = router.query;

  const [overlayActive, setOverlayActive] = React.useState(true);
  React.useEffect(() => {
    const t = setTimeout(() => setOverlayActive(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const [prospect, setProspect] = React.useState(null);

  React.useEffect(() => {
    if (!id) return;
    try {
      const s = sessionStorage.getItem("selected_company_prospect");
      if (s) {
        const parsed = JSON.parse(s);
        if (parsed?.id?.toString() === id?.toString()) {
          setProspect(parsed);
          return;
        }
      }
    } catch {}
  }, [id]);

  // ✅ امضای درست هوک‌ها: بدون پارامتر؛ id را در mutate پاس بده
  const del     = useDeleteCompanyProspect(id);
  const setFU   = useSetFollowupDate();
  const clearFU = useClearFollowupDate();

  const notesQuery = useCompanyProspectNotes(id);
  const notes = React.useMemo(() => {
    const d = notesQuery?.data;
    if (!d) return [];
    if (Array.isArray(d)) return d;
    if (Array.isArray(d?.data?.notes)) return d.data.notes;
    if (Array.isArray(d?.notes)) return d.notes;
    if (Array.isArray(d?.data)) return d.data;
    return [];
  }, [notesQuery?.data]);

  const [openDelete, setOpenDelete] = React.useState(false);
  const [openSetFU, setOpenSetFU]   = React.useState(false);
  const [openClearFU, setOpenClearFU] = React.useState(false);

  const [followupDate, setFollowupDate] = React.useState("");

  const emitFollowupUpdated = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("prospect-followup-updated", { detail: { id } }));
    }
  }, [id]);

  const goEdit = () => {
    if (!id) return;
    if (prospect) {
      try { sessionStorage.setItem("selected_company_prospect", JSON.stringify(prospect)); } catch {}
    }
    router.push(`/crm/company-prospects/${id}/edit`);
  };

  const handleDelete = () => {
    del.mutate(undefined, {
      onSuccess: () => {
        toast.success("Company prospect deleted successfully");
        setOpenDelete(false);
        router.push("/crm/company-prospects");
      },
      onError: (e) => {
        toast.error(e?.response?.data?.meta?.msg || e?.message || "Failed to delete");
      },
    });
  };

  // ✅ SET
  const handleSetFU = () => {
    if (!followupDate || !id) return;
    const dateOnly = followupDate.slice(0, 10);
    setFU.mutate(
      { id, followup_date: dateOnly },
      {
        onSuccess: () => {
          toast.success("Follow-up set");
          setOpenSetFU(false);
          setFollowupDate("");
          emitFollowupUpdated(); // برای اطمینان از ری‌فچ SummaryCard
        },
        onError: (e) => {
          toast.error(pickFirstApiError(e)); // ✅ ارور دقیق بک‌اند
        },
      }
    );
  };

  // ✅ CLEAR
  const handleClearFU = () => {
    if (!id) return;
    clearFU.mutate(
      { id },
      {
        onSuccess: () => {
          toast.success("Follow-up cleared");
          setOpenClearFU(false);
          emitFollowupUpdated(); // برای اطمینان از ری‌فچ SummaryCard
        },
        onError: (e) => {
          toast.error(pickFirstApiError(e)); // ✅ ارور دقیق بک‌اند
        },
      }
    );
  };

  const primaryDisabled = del.isLoading || setFU.isLoading || clearFU.isLoading;

  return (
    <>
      <Head>
        <title>Prospect Details</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />

      <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <Back />

            {!prospect ? (
              overlayActive ? (
                <div className="flex justify-center">
                  <LoadingResults />
                </div>
              ) : (
                <div className="bg-white border rounded-md p-4">
                  <div className="text-brandZinc-600">
                    Prospect info not found. Please go back to the list and open again.
                  </div>
                </div>
              )
            ) : (
              <div className="flex flex-col-reverse gap-6 lg:flex-row">
                {/* چپ */}
                <div className="w-full lg:w-8/12 flex flex-col gap-4">
                  <ProspectSummaryCard prospectId={id} initial={prospect} hideActions />

                  {notesQuery.isLoading ? (
                    <div className="flex justify-center">
                      <LoadingResults />
                    </div>
                  ) : (
                    <NotesBlock prospectId={prospect.id} />
                  )}
                </div>

                {/* راست */}
                <div className="w-full lg:w-4/12 flex flex-col gap-3">
                  <Button
                    onClick={goEdit}
                    className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2"
                    disabled={primaryDisabled}
                  >
                    Edit Prospect
                  </Button>

                  <Button
                    onClick={() => setOpenSetFU(true)}
                    className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2"
                    disabled={primaryDisabled}
                  >
                    Set Follow Up
                  </Button>

                  <Button
                    onClick={() => setOpenClearFU(true)}
                    className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-red-400 text-red-400 p-2"
                    disabled={primaryDisabled}
                  >
                    Clear Follow Up
                  </Button>

                  <Button
                    onClick={() => setOpenDelete(true)}
                    className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-red-500 text-red-500 p-2"
                    disabled={primaryDisabled}
                  >
                    Delete Company
                  </Button>
                </div>
              </div>
            )}
          </RedirectWrap>
        </div>
      </main>

      <ModalLoading open={overlayActive} close={overlayActive} />

      {/* Delete */}
      <Dialog size="xs" open={openDelete} handler={() => setOpenDelete(false)} className="z-50 p-6 bg-brandWhite rounded-8px shadow-light">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Clear onClick={() => setOpenDelete(false)} className="text-red-500 text-2xl" />
            <h3 className="text-lg font-semibold text-gray-900">Remove Prospect</h3>
          </div>
          <p className="text-gray-600">
            Are you sure you want to remove the company prospect for {prospect?.company_name}?
          </p>
          <div className="flex gap-3 justify-end mt-4">
            <Button onClick={() => setOpenDelete(false)} variant="outlined" className="bg-white-900 text-black ">
              Cancel
            </Button>
            <Button onClick={handleDelete} disabled={del.isLoading} className="bg-red-500 hover:bg-red-600 normal-case">
              {del.isLoading ? "Removing..." : "Yes, Remove"}
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Clear FU */}
      <Dialog size="xs" open={openClearFU} handler={() => setOpenClearFU(false)} className="z-50 p-6 bg-brandWhite rounded-8px shadow-light">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Clear onClick={() => setOpenClearFU(false)} className="text-red-500 text-2xl" />
            <h3 className="text-lg font-semibold text-gray-900">Clear Follow Up Date</h3>
          </div>
          <p className="text-gray-600">
            Are you sure you want to clear the follow-up date for this contact? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end mt-4">
            <Button onClick={() => setOpenClearFU(false)} variant="outlined" className="bg-white-900 text-black">
              Cancel
            </Button>
            <Button onClick={handleClearFU} disabled={clearFU.isLoading} className="bg-red-500 hover:bg-red-600 normal-case">
              {clearFU.isLoading ? "Clearing..." : "Yes, Clear"}
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Set FU */}
      <Dialog size="xs" open={openSetFU} handler={() => setOpenSetFU(false)} className="z-50 p-6 bg-brandWhite rounded-8px shadow-light">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Clear onClick={() => setOpenSetFU(false)} className="text-red-500 text-2xl" />
            <h3 className="text-lg font-semibold text-gray-900">Set Follow Up Date</h3>
          </div>

        <div className="flex flex-col gap-2">
            <label className="text-sm text-brandZinc-600">Follow-up Date (YYYY-MM-DD)</label>
            <input
              type="date"
              className="border rounded-md p-2 bg-gray-50"
              value={followupDate}
              onChange={(e) => setFollowupDate(e.target.value)}
            />
          </div>

          <div className="flex gap-3 justify-end mt-2">
            <Button variant="outlined" onClick={() => setOpenSetFU(false)} className="bg-white-900 text-black">
              Cancel
            </Button>
            <Button onClick={handleSetFU} disabled={!followupDate || setFU.isLoading} className="bg-brandBlue text-white normal-case">
              {setFU.isLoading ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
