import {useState} from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import ValidateField from "@/src/func/ValidateField";
import {emailRegex, phoneRegex} from "@/src/regex/Regexes";
import Button from "@/components/Common/Button";
import useConsultants from "@/src/hooks/useConsultants";
import useStates from "@/src/hooks/useStates";
import Title from "@/components/Common/Typography/Title";
import {useRouter} from "next/router";
import EmployeeDetails from "@/components/Admin/Employee/forms/EmployeeDetails";
import axios from "axios";
import EmployeeAccess from "@/components/Admin/Employee/forms/EmployeeAccess";
import useAdminAccountInfo from "@/src/hooks/useAdminAccountInfo";

function CreateEmployeeForm({query, setQuery, id}) {

    const [updateEmployeeDetails, setUpdateEmployeeDetails] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile: '',
        role: 'consultant',
        password: ''
    });

    const [employeePermissions, setEmployeePermissions] = useState([]);

    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const router = useRouter();

    const { data: accountInfo } = useAdminAccountInfo();
    
    // Check if the current admin has super-admin role
    const isSuperAdmin = accountInfo?.admin_roles?.includes('super-admin') || false;

    const handleUpdate = async () => {
        setErrors(null);

        const equal = false

        let access_token = localStorage.getItem("admin_token");

        let token = `Bearer ${access_token}`;

        const updateQuote = {...updateEmployeeDetails};

        setIsLoading(true);

        // Create request payload and exclude role if not super admin
        const requestPayload = {
            ...updateQuote,
            permissions: employeePermissions
        };

        // Remove role from request if current admin is not super admin
        if (!isSuperAdmin) {
            delete requestPayload.role;
        }

        axios.post(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/employee`, requestPayload, {
            headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                authorization: token,
            },
        }).then((data) => {
            setQuery(data.data);
            router.push('/crm/employees')
            // setTimeout(() => {
            //     window.location.href = '/crm/employees'
            // }, 5000);
        })
            .catch(({response}) => {
                setErrors(response.data.errors);
            }).finally(() => setIsLoading(false))
    };

    return (
        <>
            <div className="flex items-center justify-between">
                <Title className="text-brandBlue !text-left text-4xl">Add Employee</Title>
                <Button className="text-white bg-brandBlue w-max min-w-[200px]" onClick={handleUpdate}>
                    Add Employee
                </Button>
            </div>
            <EmployeeDetails
                setUpdateEmployeeDetails={setUpdateEmployeeDetails}
                updateEmployeeDetails={updateEmployeeDetails}
                errors={errors}
                createMode
            />
            <EmployeeAccess
                currentPermissions={employeePermissions}
                setCurrentPermissions={setEmployeePermissions}
            />
            <ModalLoading open={isLoading} close={isLoading}/>
        </>
    );
}

export default CreateEmployeeForm;
