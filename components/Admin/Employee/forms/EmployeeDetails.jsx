import PersonIcon from "@/components/Icon/Person";
import Title4 from "@/components/Common/Typography/Title4";
import Input2 from "@/components/Common/Form/Input2";
import Selective from "@/components/Common/Form/Selective/Selective";
import Button from "@/components/Common/Button";
import {Radio, Switch, Typography} from "@material-tailwind/react";
import PasswordInput from "@/components/Common/PasswordInput";
import React from "react";
import useAdminAccountInfo from "@/src/hooks/useAdminAccountInfo";

function EmployeeDetails({updateEmployeeDetails, setUpdateEmployeeDetails, handleSubmit, errors, createMode}) {

    const { data: accountInfo, isLoading: accountLoading } = useAdminAccountInfo();
    
    // Check if the current admin has super-admin role
    const isSuperAdmin = accountInfo?.admin_roles?.includes('super-admin') || false;

    return (
        <div
            className="p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
            id="employeeDetails"
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-10px">
                    <PersonIcon color="#265EA7" width="32" height="32"/>
                    <Title4 className="text-brandBlue">Employee Details</Title4>
                </div>
                {!createMode && (
                    <Button
                        onClick={handleSubmit}
                        type="button"
                        className={"shadow-Elevation hover:bg-gray-400 rounded-4px text tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-max"}
                    >
                        Save
                    </Button>
                )}

            </div>

            <div className="flex flex-col gap-24px">
                <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-3 lg:grid-rows-1 gap-x-10px gap-y-24px">
                    <Input2
                        value={updateEmployeeDetails.first_name}
                        placeholder="First Name"
                        onChange={(e) =>
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                first_name: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                    <Input2
                        value={updateEmployeeDetails.last_name}
                        placeholder="Last Name"
                        onChange={(e) =>
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                last_name: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                    <Selective
                        placeholder="Role"
                        value={updateEmployeeDetails.role}
                        handleValue={(optionName, optionValue) => {
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                role: optionValue,
                            }))
                        }}
                        values={[{id: 'consultant', name: 'Consultant'}, {id: 'admin', name: 'Admin'}, {id: 'super-admin', name: 'Super Admin'}]}
                        disabled={!isSuperAdmin}
                    />
                </div>
                <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-x-10px gap-y-24px">
                    <Input2
                        value={updateEmployeeDetails.email}
                        placeholder="Email Address"
                        onChange={(e) =>
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                email: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                    <Input2
                        value={updateEmployeeDetails.mobile}
                        placeholder="Phone number"
                        onChange={(e) =>
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                mobile: e.target.value.replace(/[\D]/g, "").substring(0, 10),
                            }))
                        }
                        inputMode="numeric"
                    />
                    <PasswordInput
                        name="password"
                        value={updateEmployeeDetails.password}
                        onChange={(e) =>
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                password: e.target.value
                            }))
                        }
                        isValid={true}
                        type="password"
                        placeholder="Password"
                        className=" placeholder:text-brandZinc-500 focus:outline-none w-full"
                    />
                    <div className={`flex flex-row justify-start gap-12`}>
                        <Radio
                            name="active"
                            label="Active"
                            value={"1"}
                            checked={updateEmployeeDetails.active == 1}
                            onChange={(e) => {
                                setUpdateEmployeeDetails((prevState) => ({
                                    ...prevState,
                                    active: e.target.value
                                }))
                            }}
                        />
                        <Radio
                            name="is_active"
                            label="Inactive"
                            value={"0"}
                            checked={updateEmployeeDetails.active == 0}
                            onChange={(e) => {
                                setUpdateEmployeeDetails((prevState) => ({
                                    ...prevState,
                                    active: e.target.value
                                }))
                            }}
                        />
                    </div>

                    <Switch
                        checked={updateEmployeeDetails.assign_writer_role}
                        onClick={(e) => {
                            setUpdateEmployeeDetails((prevState) => ({
                                ...prevState,
                                assign_writer_role: e.target.checked,
                            }))
                        }}
                        label={
                            <div>
                                <Typography color="blue-gray" className="font-medium">
                                    Content Writer
                                </Typography>
                                <Typography variant="small" color="gray" className="font-normal">
                                    This employee can write content
                                </Typography>
                            </div>
                        }
                        containerProps={{
                            className: "-mt-5",
                        }}
                    />
                </div>
            </div>
            {errors &&
                Object.values(errors).map((error) => (
                    <span className="text-12px text-red-600 ">{error}</span>
                ))}
        </div>
    );
}

export default EmployeeDetails;
