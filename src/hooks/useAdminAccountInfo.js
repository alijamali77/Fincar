import { useQuery } from "react-query";
import axios from "axios";
import { useContext } from "react";
import LogStateAccount from "@/components/context";

const useAdminAccountInfo = () => {
    const isLogin = useContext(LogStateAccount);

    return useQuery(['accountInfoa'], async () => {
        try {
            const token = localStorage.getItem('admin_token');
            const res = await axios.get(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/account`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            isLogin.setAdminAccountInfo(res.data);
            return res.data; // Axios automatically parses JSON responses
        } catch (error) {
            // Check if the error is due to an expired token (401 Unauthorized)
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('admin_token');
                isLogin.setLogStateAdmin(false);
                isLogin.setAdminAccountInfo(null);
                throw new Error('Admin token expired. Please login again.');
            }
            // For other errors, just rethrow
            throw error;
        }
    }, {
        // When token is expired and removed, this will prevent infinite error loops
        retry: (failureCount, error) => {
            // Don't retry on 401 errors
            if (error.message === 'Admin token expired. Please login again.') {
                return false;
            }
            // Retry other errors up to 1ش times
            return failureCount < 1;
        },
        onError: (error) => {
            console.error('Error fetching admin account info:', error.message);
        }
    });
};

export default useAdminAccountInfo;