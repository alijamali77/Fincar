import {Chip} from "@material-tailwind/react";

const getStatusStyles = (status) => {
    switch (status) {
        case 'Lead':
            return { bg: 'bg-white', text: 'text-brandBlack', dot: 'bg-brandBlack' };
        case 'Active':
            return { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-600' };
        case 'App Taken':
            return { bg: 'bg-green-50', text: 'text-green-600', dot: 'bg-green-600' };
        case 'NTU':
            return { bg: 'bg-gray-200', text: 'text-gray-800', dot: 'bg-gray-800' };
        case 'Dead':
            return { bg: 'bg-gray-200', text: 'text-gray-600', dot: 'bg-gray-600' };
        case 'Client':
            return { bg: 'bg-yellow-100', text: 'text-[#C28400]', dot: 'bg-[#C28400]' };
        case 'Fall Over':
            return { bg: 'bg-orange-50', text: 'text-orange-800', dot: 'bg-orange-800' };
        default:
            return { bg: 'bg-indigo-50', text: 'text-indigo-600', dot: 'bg-indigo-600' };
    }
};

const FCStatusBadge = ({status}) => {
    const styles = getStatusStyles(status);

    return (
        <Chip
            variant="ghost"
            size="sm"
            className={`inline-flex rounded-xl normal-case ${styles.bg} ${styles.text}  font-medium text-sm`}
            value={<span>{status}</span>}
            icon={
                <span className={`mt-1 ms-1 align-middle block h-2 w-2 rounded-full ${styles.dot}`} />
            }
        />
    );
};

export default FCStatusBadge;
