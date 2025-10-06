import { useQuery } from "react-query";
import axios from "axios";
import {useContext} from "react";
import LogStateAccount from "@/components/context";

const useAdminAccountInfo = () => {
    const isLogin = useContext(LogStateAccount)
    return useQuery(['partner-account-info'], async () => {
        const token = localStorage.getItem('partner_token');
        const res = await axios.get(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/partner/account`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });
        isLogin.setPartnerAccountInfo(res.data)
        return res.data; // Axios automatically parses JSON responses
    });
};

export default useAdminAccountInfo;
