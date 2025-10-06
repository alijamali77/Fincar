import React, {useContext} from 'react';
import LogStateAccount from "@/components/context";

/**
 * Wrapper for role-based rendering.
 * @param {React.ReactNode} children - Components to render if role is granted.
 * @param {string} role - The required role.
 */
const RoleWrapper = ({ children, role }) => {
    const isLogin = useContext(LogStateAccount)

    if (!isLogin.adminAccountInfo || !isLogin.adminAccountInfo?.admin_roles.includes(role)) {
        return null; // Hide the component if role is not granted
    }

    return <>{children}</>; // Render children if role is granted
};

export default RoleWrapper;
