// pages/crm/company-prospects/index.jsx
import Head from "next/head";
import React from "react";
import Navbar from "@/components/Admin/Navbar/Navbar";
import RedirectWrap from "@/components/Common/RedirectWrap";
import H2 from "@/components/Common/Typography/H2";
import SearchBar from "@/components/Common/SearchBar";
import FilterButton from "@/components/Common/FilterButton";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import SortIcon from "@/components/Admin/table/SortIcon";
import useFetchCompanyProspects from "@/src/hooks/fetchCompanyProspects";
import { useRouter } from "next/router";
import Button from "@/components/Common/Button";
import PermissionWrapper from "@/components/Common/PermissionWrapper";
import ExportCompanyProspects from "@/components/Admin/CompanyProspects/ExportCompanyProspects";
import useConsultants from "@/src/hooks/useConsultants";
import LoadingResults from "@/components/Common/LoadingResults";
import ErroMessage from "@/components/Common/ErrorMessage";
import ModalLoading from "@/components/Common/ModalLoading";

/** پنل فیلتر با استایل مشابه Contacts */
function FilterProspectsPanel({ isOpen, filters, submitCallback, setIsOpen }) {
  const { data: consultantsData } = useConsultants();
  const consultantOptions = React.useMemo(() => {
    const list = consultantsData?.data?.consultants || [];
    return list.map((c) => ({ id: String(c.id), name: `${c.first_name} ${c.last_name}` }));
  }, [consultantsData]);

  // در صورت نیاز می‌تونی این لیست رو با مقادیر واقعی‌تون جایگزین کنی
  const STATUS_OPTIONS = [
    "", "New", "Contacting", "Presentation", "Follow-up", "Proposal", "Negotiation", "Won", "Lost", "NTU", "Dead"
  ];

  const [local, setLocal] = React.useState({
    start_date: filters?.start_date || "",
    end_date: filters?.end_date || "",
    consultant_assign_id: filters?.consultant_assign_id ? String(filters.consultant_assign_id) : "",
    prospect_status: filters?.prospect_status || "",
  });

  React.useEffect(() => {
    setLocal({
      start_date: filters?.start_date || "",
      end_date: filters?.end_date || "",
      consultant_assign_id: filters?.consultant_assign_id ? String(filters.consultant_assign_id) : "",
      prospect_status: filters?.prospect_status || "",
    });
  }, [filters]);

  if (!isOpen) return null;

  const clearField = (k) => setLocal((s) => ({ ...s, [k]: "" }));
  const resetDates = () => setLocal((s) => ({ ...s, start_date: "", end_date: "" }));
  const resetStatus = () => clearField("prospect_status");
  const resetConsultant = () => clearField("consultant_assign_id");

  const resetAll = () => {
    setLocal({
      start_date: "",
      end_date: "",
      consultant_assign_id: "",
      prospect_status: "",
    });
  };

  const submit = () => {
    const cleaned = {};
    if (local.start_date) cleaned.start_date = local.start_date; // yyyy-mm-dd
    if (local.end_date) cleaned.end_date = local.end_date;       // yyyy-mm-dd
    if (local.consultant_assign_id) cleaned.consultant_assign_id = Number(local.consultant_assign_id);
    if (local.prospect_status) cleaned.prospect_status = local.prospect_status;
    submitCallback(cleaned); // فیلتر در فرانت
  };

  return (
    <div className="">
      <div className="shadow-light p-4 h-full rounded-md">
        {/* Header */}
        <div className="mb-2 pb-4 border-b-[1px] border-brandSky-100">
          <h6 className="font-bold text-lg">Filter</h6>
        </div>

        <div className="flex flex-col justify-between gap-4 py-2">
          {/* Enquiry Date */}
          <div className="mainFilter flex flex-col justify-between">
            <div className="enquiryDate flex flex-col justify-between gap-2">
              <div className="flex flex-row justify-between">
                <div className="flex items-end pt-4 text-center">
                  <h6 className="font-semibold text-sm">Created Date</h6>
                </div>
                <div className="flex items-end pt-4 text-center">
                  <button onClick={resetDates} className="font-bold text-brandBlue text-base">Reset</button>
                </div>
              </div>

              <div className="flex flex-row justify-between gap-1">
                {/* Start Date */}
                <div className="relative w-full min-w-[200px] h-11">
                  <input
                    type="date"
                    name="start_date"
                    className="peer w-full h-full bg-transparent text-blue-gray-700 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 disabled:cursor-not-allowed transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent placeholder:opacity-0 focus:placeholder:opacity-100 text-sm px-3 py-3 rounded-md border-blue-gray-200 focus:border-gray-900 h-[52px]"
                    placeholder=" "
                    value={local.start_date}
                    onChange={(e) => setLocal((s) => ({ ...s, start_date: e.target.value }))}
                  />
                  <label className="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal !overflow-visible truncate peer-placeholder-shown:text-blue-gray-500 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[4.1] text-gray-500 peer-focus:text-gray-900 before:border-blue-gray-200 peer-focus:before:!border-gray-900 after:border-blue-gray-200 peer-focus:after:!border-gray-900">
                    Start date
                  </label>
                </div>

                {/* End Date */}
                <div className="relative w-full min-w-[200px] h-11">
                  <input
                    type="date"
                    name="end_date"
                    className="peer w-full h-full bg-transparent text-blue-gray-700 font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 disabled:cursor-not-allowed transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent placeholder:opacity-0 focus:placeholder:opacity-100 text-sm px-3 py-3 rounded-md border-blue-gray-200 focus:border-gray-900 h-[52px]"
                    placeholder=" "
                    value={local.end_date}
                    onChange={(e) => setLocal((s) => ({ ...s, end_date: e.target.value }))}
                  />
                  <label className="flex w-full h-full select-none pointer-events-none absolute left-0 font-normal !overflow-visible truncate peer-placeholder-shown:text-blue-gray-500 leading-tight peer-focus:leading-tight peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500 transition-all -top-1.5 peer-placeholder-shown:text-sm text-[11px] peer-focus:text-[11px] before:content[' '] before:block before:box-border before:w-2.5 before:h-1.5 before:mt-[6.5px] before:mr-1 peer-placeholder-shown:before:border-transparent before:rounded-tl-md before:border-t peer-focus:before:border-t-2 before:border-l peer-focus:before:border-l-2 before:pointer-events-none before:transition-all peer-disabled:before:border-transparent after:content[' '] after:block after:flex-grow after:box-border after:w-2.5 after:h-1.5 after:mt-[6.5px] after:ml-1 peer-placeholder-shown:after:border-transparent after:rounded-tr-md after:border-t peer-focus:after:border-t-2 after:border-r peer-focus:after:border-r-2 after:pointer-events-none after:transition-all peer-disabled:after:border-transparent peer-placeholder-shown:leading-[4.1] text-gray-500 peer-focus:text-gray-900 before:border-blue-gray-200 peer-focus:before:!border-gray-900 after:border-blue-gray-200 peer-focus:after:!border-gray-900">
                    End date
                  </label>
                </div>
              </div>
            </div>
          </div>
          {/* Consultant */}
          <div className="consultant flex flex-col justify-between gap-2">
            <div className="flex flex-row justify-between">
              <div className="flex items-end pt-4 text-center">
                <h6 className="font-semibold text-sm">Consultant</h6>
              </div>
              <div className="flex items-end pt-4 text-center">
                <button onClick={resetConsultant} className="font-bold text-brandBlue text-base">Reset</button>
              </div>
            </div>

            <div className="flex flex-row justify-between gap-1">
              <div className="relative w-full min-w-[200px] h-10">
                <select
                  className="peer w-full bg-transparent text-blue-gray-700 font-sans font-normal text-left outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 disabled:cursor-not-allowed transition-all border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 h-[52px] align-middle items-center"
                  value={local.consultant_assign_id}
                  onChange={(e) => setLocal((s) => ({ ...s, consultant_assign_id: e.target.value }))}
                >
                  <option value="">-- Any --</option>
                  {consultantOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
            
              </div>
            </div>
          </div>
        </div>

   

        {/* Footer */}
        <div className="flex items-end border-t-[1px] pt-4 border-[#D5E3FF]">
          <div className="flex flex-row justify-between items-center w-full">
            <button onClick={resetAll} className="font-bold text-base text-brandBlue">Reset All</button>
            <button
              type="button"
              onClick={submit}
              className="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none bg-brandBlue rounded-md text-white"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompanyProspectsPage() {
  const router = useRouter();

  // اوورلی «فقط برای شروع صفحه»
  const [overlayActive, setOverlayActive] = React.useState(true);
  React.useEffect(() => {
    const MIN_OVERLAY_MS = 1500;
    const t = setTimeout(() => setOverlayActive(false), MIN_OVERLAY_MS);
    return () => clearTimeout(t);
  }, []);

  const [errorMessage, setErrorMessage] = React.useState(null);
  const [errorKey, setErrorKey] = React.useState(0);

  const [query, setQuery] = React.useState({
    page: 1,
    search: "",
    sort: { created_at: "desc" },
    filters: {}, // فقط UI
  });

  const [searchedValue, setSearchedValue] = React.useState("");
  const [isFilterPanelOpen, setIsFilterPanelOpen] = React.useState(false);
  const [tempSort, setTempSort] = React.useState([{ id: "created_at", desc: true }]);

  // فقط برای UI فیلتر؛ به بک‌اند پاس داده نمی‌شود
  const [clientFilters, setClientFilters] = React.useState({});

  // Restore state
  React.useEffect(() => {
    const saved = sessionStorage.getItem("listingState_company_prospects");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setQuery(parsed);
        setSearchedValue(parsed.search || "");
        if (parsed.sort) {
          const sortKey = Object.keys(parsed.sort)[0];
          const sortDesc = parsed.sort[sortKey] === "desc";
          setTempSort([{ id: sortKey, desc: sortDesc }]);
        }
        if (parsed.filters) setClientFilters(parsed.filters);
        sessionStorage.removeItem("listingState_company_prospects");
      } catch {
        sessionStorage.removeItem("listingState_company_prospects");
      }
    }
  }, []);

  // درخواست لیست (بدون فیلتر سمت سرور)
  const { data, isLoading, isError, error, isRefetching } = useFetchCompanyProspects({
    page: query.page,
    search: query.search,
    sort: query.sort,
    filters: {}, // فیلتر سروری خاموش
  });

  // ErrorBox
  React.useEffect(() => {
    if (isError && error) {
      const serverMsg =
        error?.response?.data?.meta?.msg ||
        error?.response?.data?.meta?.error ||
        error?.message ||
        "An error occurred while loading company prospects.";
      setErrorMessage(serverMsg);
      setErrorKey((k) => k + 1);
      const t = setTimeout(() => setErrorMessage(null), 20000);
      return () => clearTimeout(t);
    } else {
      setErrorMessage(null);
    }
  }, [isError, error]);

  const columns = [
    {
      accessorKey: "created_at",
      header: (header) => (
        <div className="inline-flex items-center justify-between gap-4">
          Created Date
          <SortIcon desc={header.column.getIsSorted()} />
        </div>
      ),
      cell: (info) => <div className="w-[150px] whitespace-nowrap">{info.getValue() ?? "-"}</div>,
    },
    {
      accessorKey: "company_name",
      header: (header) => (
        <div className="inline-flex justify-between w-full">
          Company
          <SortIcon desc={header.column.getIsSorted()} />
        </div>
      ),
      cell: (info) => <div className="w-[160px] line-clamp-2 truncate">{info.getValue() ?? "-"}</div>,
    },
    {
      accessorKey: "company_linkedin",
      header: () => <div className="w-full">LinkedIn</div>,
      cell: (info) => {
        const url = info.getValue();
        return url ? (
          <a className="text-brandBlue underline" href={url} target="_blank" rel="noreferrer">
            Open
          </a>
        ) : (
          "-"
        );
      },
      enableSorting: false,
    },
    {
      accessorKey: "primary_contact_name",
      header: (header) => (
        <div className="w-full">
          Primary Contact
          <SortIcon desc={header.column.getIsSorted()} />
        </div>
      ),
      cell: (info) => info.getValue() ?? "-",
    },
    {
      accessorKey: "primary_contact_number",
      header: () => <div className="w-full">Primary Number</div>,
      cell: (info) => <div className="text-brandBlue font-extrabold">{info.getValue() ?? "-"}</div>,
      enableSorting: false,
    },
    {
      accessorKey: "primary_email_address",
      header: () => <div className="w-full">Primary Email</div>,
      cell: (info) => info.getValue() ?? "-",
      enableSorting: false,
    },
    {
      accessorKey: "secondary_contact_name",
      header: () => <div className="w-full">Secondary Contact</div>,
      cell: (info) => info.getValue() ?? "-",
      enableSorting: false,
    },
    {
      accessorKey: "secondary_contact_number",
      header: () => <div className="w-full">Secondary Number</div>,
      cell: (info) => info.getValue() ?? "-",
      enableSorting: false,
    },
    {
      accessorKey: "secondary_email_address",
      header: () => <div className="w-full">Secondary Email</div>,
      cell: (info) => info.getValue() ?? "-",
      enableSorting: false,
    },
    {
      accessorKey: "prospect_status",
      header: (header) => (
        <div className="min-w-[120px] w-full">
          Status
          <SortIcon desc={header.column.getIsSorted()} />
        </div>
      ),
      cell: (info) => info.getValue() ?? "-",
    },
    {
      accessorKey: "assigned_consultant_name",
      header: (header) => (
        <div className="w-full">
          Consultant
          <SortIcon desc={header.column.getIsSorted()} />
        </div>
      ),
      cell: (info) => info.getValue() ?? "-",
    },
  ];

  const toggleFilterPanel = () => setIsFilterPanelOpen((s) => !s);
  const search = (v) => setSearchedValue(v);
  const submitSearch = () => setQuery((p) => ({ ...p, page: 1, search: searchedValue }));

  const submitSort = (sortingState) => {
    const next = { [sortingState()[0]["id"]]: sortingState()[0]["desc"] ? "desc" : "asc" };
    setQuery((prev) => ({ ...prev, sort: next }));
    setTempSort(sortingState());
  };

  // فیلتر فقط در فرانت
  const submitFilters = (cleaned) => {
    setIsFilterPanelOpen(false);
    setClientFilters(cleaned || {});
    setQuery((p) => ({ ...p, page: 1 }));
  };

  const allProspects = data?.data?.company_prospects || [];
  const totalPages = data?.data?.pages || 1;

  // فیلتر فرانت: تاریخ، Consultant، Status
  const visibleProspects = React.useMemo(() => {
    if (!clientFilters || Object.keys(clientFilters).length === 0) return allProspects;
    const { start_date, end_date, consultant_assign_id, prospect_status } = clientFilters;

    const start = start_date ? new Date(start_date) : null;
    const end = end_date ? new Date(new Date(end_date).setHours(23, 59, 59, 999)) : null;

    return allProspects.filter((row) => {
      const created = row?.created_at ? new Date(row.created_at) : null;
      if (start && created && created < start) return false;
      if (end && created && created > end) return false;
      if (consultant_assign_id && Number(row?.consultant_assign_id) !== Number(consultant_assign_id)) return false;
      if (prospect_status && String(row?.prospect_status || "").toLowerCase() !== prospect_status.toLowerCase()) return false;
      return true;
    });
  }, [allProspects, clientFilters]);

  const clickOnRowEvent = (id) => {
    const selected = allProspects.find((p) => p.id === id); // ذخیره همان آیتم اصلی
    if (selected) sessionStorage.setItem("selected_company_prospect", JSON.stringify(selected));
    router.push(`/crm/company-prospects/${id}`);
  };

  return (
    <>
      <Head>
        <title>Company Prospects</title>
        <meta name="description" content="FinCar" />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <div className="flex items-center justify-between">
            <H2 className="text-brandBlue mb-30px">Company Prospects</H2>
            <PermissionWrapper permission={"create contacts"}>
              <Button
                className="text-white bg-brandBlue w-max min-w-[200px]"
                onClick={() => router.push("/crm/company-prospects/create?redirect_url=/crm/company-prospects")}
              >
                Add Prospect
              </Button>
            </PermissionWrapper>
          </div>

          <RedirectWrap admin>
            <div className="flex gap-2 flex-wrap h-full mb-4">
              <SearchBar
                placeholder="Search by company, contact, email, phone"
                onChange={search}
                search={submitSearch}
                searchedValue={searchedValue}
              />

              <div className="flex items-center gap-2 relative">
                <div className="relative">
                  <FilterButton
                    filtersNumber={Object.keys(clientFilters).length}
                    onClick={toggleFilterPanel}
                  >
                    Filter
                  </FilterButton>

                  {/* Dropdown Panel with new styling */}
                  <div className="absolute z-50 top-full end-0 mt-2 bg-white shadow-md rounded-md border border-gray-200 w-full md:w-[500px]">
                    <FilterProspectsPanel
                      isOpen={isFilterPanelOpen}
                      filters={clientFilters}
                      submitCallback={submitFilters}
                      setIsOpen={setIsFilterPanelOpen}
                    />
                  </div>
                </div>

                {/* Export بعد از فیلتر کلاینت */}
                <ExportCompanyProspects rows={visibleProspects} />
              </div>

              {/* ErrorBox */}
              {errorMessage && (
                <div key={errorKey} className="w-full bg-red-50 border border-red-200 rounded-md p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Error loading prospects</h3>
                        <div className="mt-2 text-sm text-red-700">
                          <ErroMessage>{errorMessage}</ErroMessage>
                        </div>
                        <p className="mt-1 text-xs text-red-600">
                          Please try again or check your connection.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setErrorMessage(null)}
                      className="flex-shrink-0 ml-3 text-red-400 hover:text-red-600"
                      aria-label="Dismiss error"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5">
              {overlayActive ? null : isLoading ? (
                <div className="flex justify-center"><LoadingResults /></div>
              ) : isRefetching ? (
                <div className="flex justify-center"><LoadingResults /></div>
              ) : isError ? (
                <pre className="text-red-600 whitespace-pre-wrap">
                  {error?.response?.data?.meta?.msg || error?.message || "Error loading prospects"}
                </pre>
              ) : (
                <DataTableWithPaginationBar
                  data={visibleProspects}
                  setQuery={setQuery}
                  columns={columns}
                  onSorting={submitSort}
                  sort={tempSort}
                  isReFetching={isRefetching}
                  manualSorting={true}
                  onClick={clickOnRowEvent}
                  specificRowCondition={() => false}
                  currentPage={query.page}
                  totalPages={totalPages}
                  onPageChange={(page) => setQuery((prev) => ({ ...prev, page }))}
                />
              )}
            </div>
          </RedirectWrap>
        </div>
      </main>

      {/* اوورلی مرحلهٔ اول */}
      <ModalLoading open={overlayActive} close={overlayActive} />
    </>
  );
}
