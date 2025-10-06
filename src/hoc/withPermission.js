import { useRouter } from 'next/router';
import useAdminAccountInfo from "@/src/hooks/useAdminAccountInfo";
import ModalLoading from "@/components/Common/ModalLoading";
import toast from "react-hot-toast";
import {error} from "next/dist/build/output/log";

const withPermission = (Component, requiredPermission) => {
    return (props) => {
        const router = useRouter();

        const { data: accountInfo, isLoading, isError, error } = useAdminAccountInfo();

        if (isLoading) return <ModalLoading open={isLoading} close={isLoading}/>;

        if (isError) {
            toast.error(error.message);
            router.push('/crm/login');
            return null
        }

        if (!accountInfo || !accountInfo.admin_permissions.includes(requiredPermission)) {
            toast.error("You are not authorized to access this page. You have been redirected to the Account page.")
            router.push('/crm/account'); // Redirect to an unauthorized page
            return null;
        }

        return <Component {...props} />;
    };
};

export default withPermission;