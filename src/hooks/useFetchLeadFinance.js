import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useFetchLeadFinance({leadId, shouldFetchData}) {

    // Initial commission state with zeros
    const initialFinance = {
        "financier": null,
        "term": 0,
        "residual_value": 0,
        "documents_received": "",
        "approval_date": "",
        "amount_financed": 0,
        "finance_product": null,
        "document_sent": "",
        "complaints_register": null,
        "finance_contract_number": "",
        "repayment_amount": 0,
        "base_rate": 0,
        "admin_clerk": "",
        "estimated_commission": 0,
        "approval_advice_sent": "",
        "invoice_requested": "",
        "payment_to_dealer": 0,
        "document_fees_changed": 0,
        "referred_by": "",
        "fin_start_date": "",
        "customer_rate": 0,
        "settlement_date": "",
        "1st_payment_date": "",
        "finalisation_date": "",
        "invoice_received": "",
        "payment_to_pf": 0
    };

    // API functions
    const fetchFinanceData = async (leadId) => {
        try {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };
            const {data} = await axios.get(`${back_url}/get-lead-finance-details/${leadId}`, {
                headers
            });
            if (data.data.lead_finance)
                return data.data.lead_finance;
            else
                return initialFinance
        } catch (error) {
            if (error.response?.status === 404) {
                // Return initial state if finance not found
                return initialFinance;
            }
            throw error; // Re-throw other errors
        }
    };

    return useQuery({
        queryKey: ['lead-finance', leadId],
        queryFn: () => fetchFinanceData(leadId),
        enabled: !!leadId && shouldFetchData, // Only fetch when tab is active and leadId exists
        retry: (failureCount, error) => {
            // Don't retry on 404 errors
            if (error.response?.status === 404) return false;
            return failureCount < 3; // retry other errors up to 3 times
        }
    });
}