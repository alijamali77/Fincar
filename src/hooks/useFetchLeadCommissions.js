import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useFetchLeadCommissions({leadId, shouldFetchData}) {

    // Initial commission state with zeros
    const initialCommission = {
        comprehensive_insurance_commission: 0,
        LTICommission: 0,
        WarrantyCommision: 0,
        vehicle_commission: 0,
        MyInsuranceCommission: 0,
        GapInsuranceCommission: 0,
        finance_commission: 0,
        origination_fee: 0,
        brokerage_commission: 0,
        aftermarket_sale_price: 0,
        aftermarket_cost_price: 0,
        aftermarket_margin: 0
    };

    // API functions
    const fetchCommissionData = async (leadId) => {
        try {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };
            const {data} = await axios.get(`${back_url}/get-lead-commission-details/${leadId}`, {
                headers
            });
            if (data.data.lead_commission)
                return data.data.lead_commission;
            else
                return initialCommission
        } catch (error) {
            if (error.response?.status === 404) {
                // Return initial state if commission not found
                return initialCommission;
            }
            throw error; // Re-throw other errors
        }
    };

    return useQuery({
        queryKey: ['lead-commission', leadId],
        queryFn: () => fetchCommissionData(leadId),
        enabled: !!leadId && shouldFetchData, // Only fetch when tab is active and leadId exists
        retry: (failureCount, error) => {
            // Don't retry on 404 errors
            if (error.response?.status === 404) return false;
            return failureCount < 3; // retry other errors up to 3 times
        }
    });
}