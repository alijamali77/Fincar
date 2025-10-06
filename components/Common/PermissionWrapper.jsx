import React, {useContext} from 'react';
import LogStateAccount from "@/components/context";

/**
 * Wrapper for role-based rendering.
 * @param {React.ReactNode} children - Components to render if permission is granted.
 * @param {string} permission - The required permission.
 */
const PermissionWrapper = ({ children, permission }) => {
    const isLogin = useContext(LogStateAccount)

    if (!isLogin.adminAccountInfo || !isLogin.adminAccountInfo?.admin_permissions.includes(permission)) {
        return null; // Hide the component if permission is not granted
    }

    return <>{children}</>; // Render children if permission is granted
};

export default PermissionWrapper;
