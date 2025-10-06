import {useEffect, useState} from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import {useRouter} from "next/router";
import EmployeeDetails from "@/components/Admin/Employee/forms/EmployeeDetails";
import axios from "axios";
import EmployeeAccess from "@/components/Admin/Employee/forms/EmployeeAccess";
import useAdminAccountInfo from "@/src/hooks/useAdminAccountInfo";

function EditEmployeeForm({data, callback}) {

    const [updateEmployeeDetails, setUpdateEmployeeDetails] = useState({});

    const [employeePermissions, setEmployeePermissions] = useState([]);

    const [isLoading, setIsLoading] = useState(false);

    const [errors, setErrors] = useState({});

    const { data: accountInfo } = useAdminAccountInfo();
    
    // Check if the current admin has super-admin role
    const isSuperAdmin = accountInfo?.admin_roles?.includes('super-admin') || false;

    useEffect(() => {
        if (data && !updateEmployeeDetails.first_name) {

            setUpdateEmployeeDetails({
                id: data.Employee.id,
                first_name: data.Employee.first_name,
                last_name: data.Employee.last_name,
                email: data.Employee.email,
                mobile: data.Employee.mobile_number,
                role: data.Employee.role || 'consultant',
                active: data.Employee.active,
                assign_writer_role: data.is_content_writer,
            });

            setEmployeePermissions(data.permissions);
        }
    }, [data])


    const handleUpdate = async () => {
        setErrors(null);

        let access_token = localStorage.getItem("admin_token");

        let token = `Bearer ${access_token}`;

        setIsLoading(true);

        // Create request payload and exclude role if not super admin
        const requestPayload = {
            ...updateEmployeeDetails,
            permissions: employeePermissions
        };

        // Remove role from request if current admin is not super admin
        if (!isSuperAdmin) {
            delete requestPayload.role;
        }

        axios.post(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/employee/${updateEmployeeDetails.id}`, requestPayload, {
            headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                authorization: token,
            },
        }).then((data) => {
            if (!data.errors) {
                if (callback) {
                    callback();
                }
            } else {
                setErrors(data.errors)
            }
        })
            .catch((error) => {
                setErrors(error.response.data.errors);
            })
            .finally(() => setIsLoading(false))
    };

    return (
        <div className={'flex flex-col gap-8'}>
            <EmployeeDetails
                setUpdateEmployeeDetails={setUpdateEmployeeDetails}
                updateEmployeeDetails={updateEmployeeDetails}
                errors={errors}
                handleSubmit={handleUpdate}
            />
            <EmployeeAccess
                currentPermissions={employeePermissions}
                setCurrentPermissions={setEmployeePermissions}
                handleSubmit={handleUpdate}
            />
            <ModalLoading open={isLoading} close={isLoading}/>
        </div>
    );
}

export default EditEmployeeForm;
