import React from "react";
import { Button, Dialog } from "@material-tailwind/react";
import LoadingResults from "@/components/Common/LoadingResults";
import toast from "react-hot-toast";
import { PollOutlined, SearchOff, CheckBoxOutlined } from "@mui/icons-material";
import {
  useAddCompanyProspectNote,
  useCompanyProspectNotes,
} from "@/src/hooks/companyProspectMutations";

/**
 * Activity (Notes) — استایل هماهنگ با جداول پروژه
 */
export default function NotesBlock({ prospectId }) {
  const [addOpen, setAddOpen] = React.useState(false);
  const [noteBody, setNoteBody] = React.useState("");

  const add = useAddCompanyProspectNote(prospectId);
  const { data, isLoading, refetch, isFetching, isError } =
    useCompanyProspectNotes(prospectId);

  const notes = React.useMemo(() => {
    const candidates = [data?.data?.notes, data?.data, data?.notes, data];
    for (const c of candidates) {
      if (Array.isArray(c)) return c;
      if (c && typeof c === "object" && Array.isArray(c.notes)) return c.notes;
    }
    return [];
  }, [data]);

  const onAdd = async () => {
    const body = noteBody.trim();
    if (!body) return;
    try {
      await add.mutateAsync(body);
      await refetch();
      setNoteBody("");
      setAddOpen(false);
      toast.success("Note added");
    } catch (e) {
   
     handleError(e)
    }
  };

  const handleError = (error) => {
  const errorData = error?.response?.data;
  if (errorData?.data) {
    // بررسی خطای note_body در داده‌ها
    const noteError = errorData?.data?.note_body || errorData?.data?.[Object.keys(errorData?.data)[0]];
    if (noteError) {
      // در اینجا noteError خطاهای دریافت شده رو نمایش می‌ده
      toast.error(noteError[0]);
    } else {
      toast.error("An error occurred!");
    }
  } else {
    toast.error("Unknown error");
  }
};



  return (
    <div className="bg-white border rounded-8px shadow-light overflow-hidden p-20px">
      {/* Header: آیکن آبی + عنوان + دکمه Update Activity */}
      <div className="flex md:flex-row flex-col justify-between gap-10px">
        <div className="flex items-center gap-10px">
          <PollOutlined className="text-brandBlue" style={{ fontSize: 40 }} />
          <h4 className="text-brandBlue font-semibold text-28px leading-36px">
            Activity Status
          </h4>
        </div>
        <div className="flex flex-row items-center gap-10px">
          <button
            type="button"
            className="flex flex-row w-full md:w-fit items-center gap-2 h-10 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
            onClick={() => setAddOpen(true)}
            title="Add Note"
          >
            <CheckBoxOutlined />
            Add Note
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="mt-4">
        {isLoading || isFetching ? (
          <div className="flex justify-center py-8">
            <LoadingResults />
          </div>
        ) : isError ? (
          <div className="text-red-600 text-sm p-4">Failed to load activity.</div>
        ) : notes.length === 0 ? (
          // ⬅️ امتی‌استیت با استایل دلخواه تو
          <div className="overflow-x-auto max-h-[800px] overflow-y-auto pe-2 border-gray-300 relative">
            <div className="flex flex-col items-center gap-4 py-10">
              <SearchOff className="text-brandBlue" style={{ fontSize: 40 }} />
              <div className="text-brandZinc-500 font-medium text-center">
                Sorry, we could not find what you are searching for.
              </div>
            </div>
            <div className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20" />
          </div>
        ) : (
          // جدول نوت‌ها
          <div className="overflow-auto">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-brandBlack-50 sticky top-0 z-10">
                <tr>
                  <th className="py-3 px-2 text-left text-xs sm:text-base cursor-pointer text-white font-bold bg-brandBlack-50">
                    <div className="inline-flex items-center justify-between gap-4">
                      Created
                    </div>
                  </th>
                  <th className="py-3 px-2 text-left text-xs sm:text-base cursor-pointer text-white font-bold bg-brandBlack-50">
                    <div className="inline-flex items-center justify-between gap-4">
                      Writer
                    </div>
                  </th>
                  <th className="py-3 px-2 text-left text-xs sm:text-base cursor-pointer text-white font-bold bg-brandBlack-50">
                    <div className="w-96">Notes</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {notes.map((n) => {
                  const id = n.note_id ?? n.id;
                  return (
                    <tr key={id} className="hover:bg-gray-100 ">
                      <td className="font-normal text-base py-2 px-3 border-b-[1px] border-[#DDE3EA] break-words whitespace-normal">
                        {n.created_at || "-"}
                      </td>
                      <td className="font-normal text-base py-2 px-3 border-b-[1px] border-[#DDE3EA] break-words whitespace-normal">
                        {n.note_writer_name || "-"}
                      </td>
                      <td className="font-normal text-base py-2 px-3 border-b-[1px] border-[#DDE3EA] break-words whitespace-normal">
                        <div className="line-clamp-3 w-96">{n.note_body || "-"}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Note Modal */}
      <Dialog
        size="sm"
        open={addOpen}
        handler={() => setAddOpen(false)}
        className="z-50 p-6 bg-brandWhite rounded-8px shadow-light"
      >
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold text-gray-900">Add Note</h3>
          <textarea
            className="border rounded-md p-2 min-h-[120px] bg-gray-50 text-gray-900"
            placeholder="Write a note..."
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            autoFocus
          />
          <div className="flex gap-3 justify-end">
            <Button variant="outlined" onClick={() => setAddOpen(false)} className="normal-case">
              Cancel
            </Button>
            <Button
              onClick={onAdd}
              disabled={!noteBody.trim() || add.isLoading}
              className="bg-brandBlue text-white normal-case"
            >
              {add.isLoading ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
