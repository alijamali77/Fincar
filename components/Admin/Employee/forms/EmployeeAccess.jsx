import {Checkbox, Typography} from "@material-tailwind/react";
import React, {useEffect, useMemo, useState} from "react";
import {BallotOutlined} from "@mui/icons-material";
import useFetchAdminPermissions from "@/src/hooks/useFetchAdminPermissions";

function EmployeeAccess({ currentPermissions, setCurrentPermissions}) {
    const [selectedPermissions, setSelectedPermissions] = useState(currentPermissions || []);

    const permissionQuery = useFetchAdminPermissions();

    const allPermissions = permissionQuery.data?.data || [];

    const allPermissionIds = useMemo(() =>
            allPermissions?.flatMap(group => group.permissions.map(permission => permission.id)) || [],
        [allPermissions]
    );

    // Sync `selectedPermissions` with `currentPermissions` when `currentPermissions` changes
    useEffect(() => {
        setSelectedPermissions(currentPermissions || []);
    }, [currentPermissions]);

    // Handle "Select All" functionality
    const handleSelectAll = (checked) => {
        setSelectedPermissions(checked ? allPermissionIds : []);
    };

    // Handle group-level checkbox changes
    const handleGroupChange = (checked, groupPermissions) => {
        setSelectedPermissions(prevState => {
            const groupIds = groupPermissions.map(permission => permission.id);
            if (checked) {
                // Add group permissions, avoiding duplicates
                return [...new Set([...prevState, ...groupIds])];
            } else {
                // Remove group permissions
                return prevState.filter(id => !groupIds.includes(id));
            }
        });
    };

    // Handle individual permission checkbox changes
    const handlePermissionChange = (checked, permissionId) => {
        setSelectedPermissions(prevState => {
            if (checked) {
                return [...prevState, permissionId]; // Add permission
            } else {
                return prevState.filter(id => id !== permissionId); // Remove permission
            }
        });
    };

    useEffect(() => {
        setCurrentPermissions(selectedPermissions || []);
    }, [selectedPermissions]);

    return (
        <div className="p-5 rounded-md shadow-md flex flex-col gap-6" id="employeeDetails">
            {/* Header Section */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <BallotOutlined style={{ fontSize: 40 }} className="text-brandBlue" />
                    <Typography variant="h4" className="text-brandBlue">Employee Access</Typography>
                </div>
                <Checkbox
                    className="checked:bg-brandBlue"
                    checked={selectedPermissions.length === allPermissionIds.length}
                    indeterminate={
                        selectedPermissions.length > 0 &&
                        selectedPermissions.length < allPermissionIds.length
                    }
                    onChange={(e) => handleSelectAll(e.target.checked)}
                />
            </div>

            {/* Permissions Section */}
            <div className="flex flex-col gap-4">
                {allPermissions.map(permissionGroup => (
                    <div key={permissionGroup.group} className="flex flex-col gap-2">
                        {/* Group Header */}
                        <div className="flex justify-between items-center bg-gradient-to-r from-transparent to-brandBlue/20 rounded-lg">
                            <Typography className="font-bold">{permissionGroup.group}</Typography>
                            <Checkbox
                                className="checked:bg-brandBlue"
                                checked={permissionGroup.permissions
                                    .map(permission => permission.id)
                                    .every(id => selectedPermissions.includes(id))}
                                indeterminate={
                                    permissionGroup.permissions.some(permission =>
                                        selectedPermissions.includes(permission.id)) &&
                                    !permissionGroup.permissions.every(permission =>
                                        selectedPermissions.includes(permission.id))
                                }
                                onChange={(e) =>
                                    handleGroupChange(e.target.checked, permissionGroup.permissions)
                                }
                            />
                        </div>

                        {/* Individual Permissions */}
                        <div className="pl-4 flex flex-col gap-2">
                            {permissionGroup.permissions.map(permission => (
                                <div key={permission.id} className="flex justify-between items-center">
                                    <Typography>{permission.permission}</Typography>
                                    <Checkbox
                                        className="checked:bg-brandBlue"
                                        checked={selectedPermissions.includes(permission.id)}
                                        onChange={(e) =>
                                            handlePermissionChange(e.target.checked, permission.id)
                                        }
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default EmployeeAccess;
