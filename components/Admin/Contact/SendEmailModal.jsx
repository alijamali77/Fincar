import React, {useState, useEffect, useRef} from "react";
import {MailOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Button, Dialog, Input, Textarea, Typography, Chip} from "@material-tailwind/react";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import toast from "react-hot-toast";
import RichTextEditor from "@/components/Common/RichTextEditor";

function SendEmailModal({closeModal, open, callback}) {

    const [loading, setLoading] = useState(false);
    const [recipientSearch, setRecipientSearch] = useState('');
    const [recipientOptions, setRecipientOptions] = useState([]);
    const [selectedRecipients, setSelectedRecipients] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [searchLoading, setSearchLoading] = useState(false);
    
    // Ref for click outside detection
    const dropdownRef = useRef(null);

    const [email, setEmail] = useState({
        user_ids: [],
        subject: '',
        body: 'Hi [first name],<br><br>', // Using 'body' for the message content
    })

    const initialValidationErrors = {
        user_ids: [],
        subject: [],
        body: [],
    }

    const [validationErrors, setValidationErrors] = useState(initialValidationErrors)

    // Function to search recipients
    const searchRecipients = async (searchTerm) => {
        if (!searchTerm.trim()) {
            setRecipientOptions([]);
            return;
        }

        setSearchLoading(true);
        try {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            const response = await axios.get(`${back_url}/admin/users/mail-recipients`, {
                headers: headers,
                params: { search: searchTerm }
            });

            // Handle the correct response structure with data.recipients
            setRecipientOptions(response.data?.data?.recipients || []);
        } catch (error) {
            console.error('Error searching recipients:', error);
            setRecipientOptions([]);
        } finally {
            setSearchLoading(false);
        }
    };

    // Debounced search effect
    useEffect(() => {
        const timer = setTimeout(() => {
            if (recipientSearch) {
                searchRecipients(recipientSearch);
            } else {
                setRecipientOptions([]);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [recipientSearch]);

    // Click outside effect to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Handle recipient selection
    const selectRecipient = (recipient) => {
        if (!selectedRecipients.find(r => r.id === recipient.id)) {
            const newSelected = [...selectedRecipients, recipient];
            setSelectedRecipients(newSelected);
            setEmail(prev => ({
                ...prev,
                user_ids: newSelected.map(r => r.id)
            }));
        }
        // Keep the dropdown open and search results visible for multiple selections
        // Don't clear recipientSearch, showDropdown, or recipientOptions
    };

    // Remove recipient
    const removeRecipient = (recipientId) => {
        const newSelected = selectedRecipients.filter(r => r.id !== recipientId);
        setSelectedRecipients(newSelected);
        setEmail(prev => ({
            ...prev,
            user_ids: newSelected.map(r => r.id)
        }));
    };

    const send = () => {
        const sendRequest = async () => {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            const response = await axios.post(`${back_url}/admin/users/send-email`, email, {
                headers: headers,
            });

            return response.data;
        };

        setLoading(true)
        setValidationErrors(initialValidationErrors)
        sendRequest()
            .then(data => {
                closeModal()
                if (callback) callback()
                toast.success(data.success || 'Email sent successfully');
                // Reset form
                setEmail({
                    user_ids: [],
                    subject: '',
                    body: 'Hi [first name],',
                });
                setSelectedRecipients([]);
                setRecipientSearch('');
            })
            .catch(error => {
                // Handle validation errors - they come in data.data structure
                const validationErrors = error.response?.data?.data || {};
                setValidationErrors(prevState => ({
                    ...prevState,
                    ...validationErrors
                }))
                
                // Show general error message if available
                if (error.response?.data?.meta?.msg) {
                    toast.error(error.response.data.meta.msg);
                } else if (error.response?.data?.error) {
                    toast.error(error.response.data.error);
                } else {
                    toast.error('An error occurred while sending the email');
                }
            })
            .finally(() => {
                setLoading(false);
            })
    }

    const handleClose = () => {
        // Reset form when modal closes
        setEmail({
            user_ids: [],
            subject: '',
            body: 'Hi [first name],<br><br>',
        });
        setSelectedRecipients([]);
        setRecipientSearch('');
        setRecipientOptions([]);
        setShowDropdown(false);
        setValidationErrors(initialValidationErrors);
        closeModal();
    }

    return (
        <Dialog
            size="md"
            open={open}
            handler={handleClose}
            className={`z-50 p-20px bg-brandWhite w-9/12 max-w-[700px] rounded-8px shadow-light gap-30px flex flex-col`}
        >

            <div className="flex flex-wrap justify-center md:flex-nowrap md:justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <MailOutlined style={{fontSize: 40}} className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">Send Email</Title4>
                </div>
                <div className="flex flex-row items-center gap-10px">
                    <button
                        onClick={send}
                        disabled={loading}
                        className="h-12 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue hover:bg-brandBlue hover:text-white disabled:opacity-50"
                    >
                        {loading ? 'Sending...' : 'Send Email'}
                    </button>
                </div>
            </div>

            <div className={`flex flex-col justify-between gap-4`}>
                {/* Recipients Multiselect */}
                <div className={`w-full relative`} ref={dropdownRef}>
                    <div className="mb-2">
                        <Typography variant="small" className="font-medium">
                            Recipients
                        </Typography>
                    </div>
                    
                    {/* Selected Recipients Display */}
                    {selectedRecipients.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                            {selectedRecipients.map(recipient => (
                                <Chip
                                    key={recipient.id}
                                    value={`${recipient.first_name} ${recipient.last_name}`}
                                    onClose={() => removeRecipient(recipient.id)}
                                    className="bg-brandBlue text-white"
                                />
                            ))}
                        </div>
                    )}

                    {/* Search Input */}
                    <Input
                        size={'lg'}
                        label={'Search recipients...'}
                        value={recipientSearch}
                        error={validationErrors.user_ids?.length}
                        onChange={(e) => {
                            setRecipientSearch(e.target.value);
                            setShowDropdown(true);
                        }}
                        onFocus={() => setShowDropdown(true)}
                    />
                    
                    {/* Dropdown */}
                    {showDropdown && (searchLoading || recipientOptions.length > 0 || (recipientSearch && recipientOptions.length === 0)) && (
                        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto z-10">
                            {searchLoading ? (
                                <div className="p-3 text-center text-gray-500">Searching...</div>
                            ) : recipientOptions.length > 0 ? (
                                recipientOptions.map(recipient => {
                                    const isSelected = selectedRecipients.find(r => r.id === recipient.id);
                                    return (
                                        <div
                                            key={recipient.id}
                                            onClick={() => selectRecipient(recipient)}
                                            className={`p-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0 ${isSelected ? 'bg-blue-50 text-blue-600' : ''}`}
                                        >
                                            <div className="font-medium">
                                                {recipient.first_name} {recipient.last_name}
                                                {isSelected && <span className="ml-2 text-xs">(Selected)</span>}
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                {recipient.email}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : recipientSearch ? (
                                <div className="p-3 text-center text-gray-500">No recipients found</div>
                            ) : null}
                        </div>
                    )}
                    
                    <Typography color="red" className="mt-2 text-xs font-normal">
                        {validationErrors.user_ids?.at(0)}
                    </Typography>
                </div>

                {/* Subject Input */}
                <div className={`w-full`}>
                    <Input
                        error={validationErrors.subject?.length}
                        size={'lg'}
                        name={'subject'}
                        label={'Subject'}
                        value={email.subject}
                        onChange={(e) => {
                            setEmail((prevState) => ({
                                ...prevState,
                                subject: e.target.value,
                            }))
                        }}
                    />
                    <Typography color="red" className="mt-2 text-xs font-normal">
                        {validationErrors.subject?.at(0)}
                    </Typography>
                </div>

                {/* Body Input */}
                <div className={`w-full`}>
                    <RichTextEditor
                        value={email.body}
                        onChange={(htmlContent) => {
                            setEmail((prevState) => ({
                                ...prevState,
                                body: htmlContent,
                            }))
                        }}
                        label="Message"
                        error={validationErrors.body?.length}
                        rows={6}
                        placeholder="Type your message..."
                    />
                    <Typography color="red" className="mt-2 text-xs font-normal">
                        {validationErrors.body?.at(0)}
                    </Typography>
                </div>
            </div>

        </Dialog>
    );
}

export default SendEmailModal; 