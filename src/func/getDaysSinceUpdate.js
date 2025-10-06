import { differenceInDays } from "date-fns";

function getDaysSinceUpdate(updated_at) {
    const now = new Date();
    const updatedAtDate = new Date(updated_at)
    const daysSynceUpdate = differenceInDays(now,updatedAtDate)
    return daysSynceUpdate;
}

export default getDaysSinceUpdate;