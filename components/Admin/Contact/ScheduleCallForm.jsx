import {CallOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Button, Input, Option, Select, Typography} from "@material-tailwind/react";
import React from "react";

export default function ScheduleCallForm({scheduleCall, setScheduleCall, validationErrors, loading, save}) {

    return (
        <>
            <div className="flex flex-wrap justify-center md:flex-nowrap md:justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <CallOutlined style={{fontSize: 40}} className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">Schedule Call</Title4>
                </div>
                <div className="flex flex-row items-center gap-10px">
                    <button
                        onClick={() => {
                            save(1)
                        }}
                        disabled={loading}

                        className="h-12 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
                    >
                        Call Tomorrow
                    </button>
                </div>
            </div>
            <div className={`flex flex-col justify-between gap-3`}>

                <div className={`flex flex-row justify-between flex-wrap gap-3`}>
                    <div className={`sm:w-full`}>
                        <Input
                            error={validationErrors.call_date?.length}
                            size={'lg'}
                            type={'date'}
                            className={''}
                            name={'call_date'}
                            label={'Date'}
                            placeholder={'Select Date'}
                            value={scheduleCall.call_date}
                            onChange={(e) => {
                                setScheduleCall((prevState) => ({
                                    ...prevState,
                                    call_date: e.target.value,
                                }))
                            }}
                        />
                        <Typography color="red"
                                    className="mt-2 text-xs font-normal">{validationErrors.call_date?.at(0)}</Typography>
                    </div>
                    <div className={`sm:w-full`}>
                        <Input
                            error={validationErrors.call_time?.length}
                            size={'lg'}
                            type={'time'}
                            name={'call_time'}
                            label={'Time'}
                            placeholder={'Select Time'}
                            value={scheduleCall.call_time}
                            onChange={(e) => {
                                setScheduleCall((prevState) => ({
                                    ...prevState,
                                    call_time: e.target.value,
                                }))
                            }}
                        />
                        <Typography color="red"
                                    className="mt-2 text-xs font-normal">{validationErrors.call_time?.at(0)}</Typography>
                    </div>
                </div>
                <div className={`mb-5`}>
                    <Select
                        name={'alert_before'}
                        size={'lg'}
                        value={scheduleCall.alert_before}
                        onChange={(e) => {
                            setScheduleCall((prevState) => ({
                                ...prevState,
                                alert_before: e,
                            }))
                        }}
                        containerProps={{className: `w-full`}}
                        variant="outlined" label="Select">
                        <Option
                            value={'No Alert'}
                        >
                            No Alert
                        </Option>
                        <Option
                            value={'0 Minutes'}
                        >
                            0 Minutes
                        </Option>
                        <Option
                            value={'5 Minutes'}
                        >
                            5 Minutes
                        </Option>
                        <Option
                            value={'10 Minutes'}
                        >
                            10 Minutes
                        </Option>
                        <Option
                            value={'15 Minutes'}
                        >
                            15 Minutes
                        </Option>
                        <Option
                            value={'30 Minutes'}
                        >
                            30 Minutes
                        </Option>
                        <Option
                            value={'1 Hour'}
                        >
                            1 Hour
                        </Option>
                        <Option
                            value={'1 Day'}
                        >
                            1 Day
                        </Option>
                        <Option
                            value={'15 Days'}
                        >
                            15 Day
                        </Option>
                        <Option
                            value={'30 Days'}
                        >
                            30 Day
                        </Option>
                    </Select>
                    <Typography color="red"
                                className="mt-2 text-xs font-normal">{validationErrors.alert_before?.at(0)}</Typography>
                </div>
                <Button
                    onClick={() => {
                        save()
                    }}
                    loading={loading}
                    disabled={loading}
                    className={`text-center justify-center normal-case text-base bg-white shadow-sm rounded-md font-semibold border-2 border-brandBlue text-brandBlue p-2 mb-2`}>
                    Save
                </Button>
            </div>
        </>
    )
}