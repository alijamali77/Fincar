import PersonIcon from "@/components/Icon/Person";
import Title4 from "@/components/Common/Typography/Title4";
import AreaText from "@/components/Common/Form/AreaText";
import Input2 from "@/components/Common/Form/Input2";
import Selective from "@/components/Common/Form/Selective/Selective";
import Button from "@/components/Common/Button";
import Text3Bold from "@/components/Common/Typography/Text3Bold";
import Subtitle2 from "@/components/Common/Typography/Subtitle2";
import removeSign from "@/src/func/removeSign";
import Text2 from "@/components/Common/Typography/Text2";
import { Input } from "@material-tailwind/react";
import { Checkbox } from "@material-tailwind/react";
import { Accordion, AccordionHeader, AccordionBody } from "@material-tailwind/react";
import { useCallback, useEffect, useState, useRef } from "react";
import {ChevronRightOutlined} from "@mui/icons-material";

function ApplicationFields(props) {
    const { setFormData, formData, fields, handleSubmit, handleValue, errors, isSubmitting } = props;

    // State to manage accordion open/close
    const [openAccordions, setOpenAccordions] = useState({});
    
    // Ref to track previous formData to prevent infinite loops
    const prevFormDataRef = useRef({});
    
    // Flag to prevent cascading formula calculations
    const [isCalculatingFormulas, setIsCalculatingFormulas] = useState(false);

    // Function to calculate formula
    const calculateFormula = useCallback((formula, formData) => {
        try {
            // Replace id_xxx with actual values
            let calculatedFormula = formula.replace(/id_(\d+)/g, (match, id) => {
                const fieldValue = formData[id]?.value || 0;
                // Convert value to number for calculations
                return parseFloat(fieldValue) || 0;
            });

            // Also try to replace field names directly (handle cases like surplus_assetproperty_at_1_amount)
            calculatedFormula = calculatedFormula.replace(/([a-zA-Z_][a-zA-Z0-9_]*)/g, (match) => {
                // Don't replace operators and numbers
                if (['and', 'or', 'if', 'else', 'true', 'false'].includes(match.toLowerCase())) {
                    return match;
                }
                // If it looks like a field name, try to find it in formData
                const fieldEntry = Object.entries(formData).find(([key, value]) => 
                    key.includes(match) || match.includes(key)
                );
                if (fieldEntry) {
                    return parseFloat(fieldEntry[1]?.value) || 0;
                }
                return 0; // Default to 0 for undefined variables
            });

            // Calculate formula (use a library like math.js in production)
            return Function('"use strict"; return (' + calculatedFormula + ')')();
        } catch (error) {
            console.error('Error calculating formula:', error);
            return 0;
        }
    }, []);

    // Function to check if section has any filled values
    const sectionHasValues = useCallback((section) => {
        if (!formData || !section?.elements) return false;

        return section.elements.some(element => {
            const fieldData = formData[element.id];
            if (!fieldData) return false;

            const value = fieldData.value;
            if (value === null || value === undefined || value === '') return false;
            if (typeof value === 'string' && value.trim() === '') return false;
            if (typeof value === 'number' && value === 0) return false;

            return true;
        });
    }, [formData]);

    // Handle accordion toggle
    const handleAccordionToggle = useCallback((sectionId) => {
        setOpenAccordions(prev => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }));
    }, []);

    // Initialize accordion states based on section properties and values
    useEffect(() => {
        if (!fields?.sections) return;

        const initialStates = {};
        fields.sections.forEach(section => {
            if (section.is_collapsable) {
                // If section has values, expand it regardless of is_collapsed
                if (sectionHasValues(section)) {
                    initialStates[section.id] = true;
                } else {
                    // Use opposite of is_collapsed (true means collapsed, so accordion should be closed)
                    initialStates[section.id] = !section.is_collapsed;
                }
            }
        });

        setOpenAccordions(prev => {
            // Only update if we don't have existing states for these sections
            const hasExistingStates = fields.sections.some(section => 
                section.is_collapsable && prev.hasOwnProperty(section.id)
            );
            
            if (hasExistingStates) {
                return prev; // Keep existing states
            }
            
            return initialStates; // Set initial states only once
        });
    }, [fields?.sections]); // Remove sectionHasValues from dependencies

    // useEffect to calculate formulas when formData changes
    useEffect(() => {
        // Don't calculate if already calculating or if data is not ready
        if (isCalculatingFormulas || !fields?.sections || !formData || Object.keys(formData).length === 0) return;

        // Compare with previous formData to prevent unnecessary recalculations
        const formDataString = JSON.stringify(formData);
        if (prevFormDataRef.current === formDataString) return;

        let hasFormulaFields = false;
        
        // First check if there are any formula fields
        fields.sections.forEach(section => {
            section.elements.forEach(element => {
                if (element.formula) {
                    hasFormulaFields = true;
                }
            });
        });
        
        if (!hasFormulaFields) {
            prevFormDataRef.current = formDataString;
            return;
        }
        
        // Set flag to prevent cascading calculations
        setIsCalculatingFormulas(true);
        prevFormDataRef.current = formDataString;

        const updatedFormData = { ...formData };
        let hasChanges = false;

        // Find fields with formulas and calculate them
        fields.sections.forEach(section => {
            section.elements.forEach(element => {
                if (element.formula && formData[element.id]) {
                    try {
                        const calculatedValue = calculateFormula(element.formula, formData);
                        const currentValue = parseFloat(updatedFormData[element.id].value) || 0;
                        const newValue = parseFloat(calculatedValue) || 0;

                        // Only update if the value actually changed (with small tolerance for floating point)
                        if (Math.abs(currentValue - newValue) > 0.01) {
                            updatedFormData[element.id] = {
                                ...updatedFormData[element.id],
                                value: newValue.toFixed(2)
                            };
                            hasChanges = true;
                        }
                    } catch (error) {
                        console.error('Error calculating formula for element', element.id, ':', error);
                    }
                }
            });
        });

        // If there are changes, update formData
        if (hasChanges) {
            setFormData(updatedFormData);
        }
        
        // Reset calculation flag after a short delay
        setTimeout(() => {
            setIsCalculatingFormulas(false);
        }, 100);
        
    }, [formData, fields?.sections, calculateFormula, isCalculatingFormulas]); // Include formData but prevent loops with flag

    // Custom accordion icon
    const AccordionIcon = useCallback(({ open }) => (
        <ChevronRightOutlined
            className={`h-5 w-5 transition-transform ${open ? '-rotate-90' : 'rotate-90'}`}
        />
    ), []);

    // Render section content
    const renderSectionContent = useCallback((section) => (
        <>
            {section.description ? (
                <div className="border border-brandBlue-100 rounded bg-[#FAFDFD] p-4 mb-4">
                    <Subtitle2>
                        {section.description}
                    </Subtitle2>
                </div>
            ) : null}
            <div className="grid grid-cols-12 gap-4">
                {section.elements.map(element => (
                    <div key={element.id} className={`col-span-${element.cols}`}>
                        <Field
                            element={element}
                            formData={formData}
                            setFormData={setFormData}
                            handleValue={handleValue}
                            removeSign={removeSign}
                        />
                    </div>
                ))}
            </div>
        </>
    ), [formData, setFormData, handleValue]);

    // Early return after all hooks
    if (!fields || !formData || !Object.keys(formData) || !fields.sections) {
        return null;
    }

    return (
        <div
            className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
            id="quoteDetails"
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-10px">
                    <PersonIcon color="#265EA7" width="32" height="32" />
                    <Title4 className="text-brandBlue">{fields.name}</Title4>
                </div>
                <Button
                    onClick={handleSubmit}
                    type="button"
                    disabled={isSubmitting}
                    className={"shadow-Elevation hover:bg-gray-400 rounded-4px text tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-max"}
                >
                    {isSubmitting ? 'Saving...' : 'Save'}
                </Button>
            </div>

            {(fields.header || fields.description) ? (
                <div className="border border-brandBlue-100 rounded bg-[#FAFDFD] p-4">
                    <Text3Bold className='text-brandBlue mb-4'>
                        {fields.header}
                    </Text3Bold>
                    <Subtitle2>
                        {fields.description}
                    </Subtitle2>
                </div>
            ) : null}

            {fields.sections.map(section => (
                <div key={section.id}>
                    {section.is_collapsable ? (
                        <Accordion
                            open={openAccordions[section.id]}
                            className="border border-gray-200 rounded-lg mb-4"
                        >
                            <AccordionHeader
                                onClick={() => handleAccordionToggle(section.id)}
                                className="text-brandBlue hover:text-brandBlue-700 px-4 py-3"
                            >
                                <div className="flex items-center justify-between w-full">
                                    <Text2 className="text-brandBlue font-medium">
                                        {section.title}
                                    </Text2>
                                    <AccordionIcon open={openAccordions[section.id]} />
                                </div>
                            </AccordionHeader>
                            <AccordionBody className="px-4 pb-4">
                                {renderSectionContent(section)}
                            </AccordionBody>
                        </Accordion>
                    ) : (
                        <div className="mb-6">
                            <Text2 className="text-brandBlue mb-3">{section.title}</Text2>
                            {renderSectionContent(section)}
                        </div>
                    )}
                </div>
            ))}

            {errors &&
                Object.values(errors).map((error, index) => (
                    <span key={index} className="text-12px text-red-600">{error}</span>
                ))}

            <div className="">
                <div className="col-span-1"></div>
                <div className="col-span-2"></div>
                <div className="col-span-3"></div>
                <div className="col-span-4"></div>
                <div className="col-span-5"></div>
                <div className="col-span-6"></div>
                <div className="col-span-7"></div>
                <div className="col-span-8"></div>
                <div className="col-span-9"></div>
                <div className="col-span-10"></div>
                <div className="col-span-11"></div>
                <div className="col-span-12"></div>
            </div>
        </div>
    );
}

export default ApplicationFields;

function Field({ element, formData, setFormData, handleValue, removeSign }) {
    const type = element.type;
    const isFormula = !!element.formula; // Check if field has formula

    if (!formData[element.id]) return null;

    if (type === 'Currency' || type === 'Text') {
        return (
            <Input2
                value={element.type === 'Text' ? formData[element.id].value : handleValue(formData[element.id].value, "Currency")}
                placeholder={element.label || element.placeholder}
                onChange={(e) => {
                    // If field has formula, it should not be editable
                    if (isFormula) return;

                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: element.type === 'Text' ? e.target.value : removeSign(e.target.value)
                        },
                    }))
                }}
                inputMode="text"
                disabled={isFormula} // Disable formula fields
                className={isFormula ? 'bg-gray-100 cursor-not-allowed' : ''} // Style for formula fields
            />
        )
    }
    else if (type === 'Dropdown') {
        return (
            <Selective
                placeholder={element.label || element.placeholder}
                value={element.options.find(item => item.id == formData[element.id].value)?.value}
                handleValue={(option, optionId) =>
                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: optionId
                        },
                    }))
                }
                values={element.options.map(option => ({
                    id: option.id,
                    name: option.value
                }))}
            />
        )
    }

    else if (type === 'Textarea') {
        return (
            <AreaText
                placeholder={element.label || element.placeholder}
                value={formData[element.id].value}
                onChange={(e) =>
                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: e.target.value
                        },
                    }))
                }
                inputMode="textarea"
                rows="5"
            />
        )
    }

    else if (type === 'Number') {
        return (
            <Input2
                value={formData[element.id].value}
                placeholder={element.label || element.placeholder}
                onChange={(e) => {
                    if (isFormula) return;

                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: e.target.value
                        },
                    }))
                }}
                inputMode="numeric"
                type='number'
                disabled={isFormula}
                className={isFormula ? 'bg-gray-100 cursor-not-allowed' : ''}
            />
        )
    }

    else if (type === 'Email') {
        return (
            <Input2
                value={formData[element.id].value}
                placeholder={element.label || element.placeholder}
                onChange={(e) =>
                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: e.target.value
                        },
                    }))
                }
                inputMode="text"
                type="email"
            />
        )
    }

    else if (type === 'Date') {
        return (
            <Input
                size={'lg'}
                type={'date'}
                className={'h-[52px]'}
                label={element.label}
                value={formData[element.id].value}
                onChange={(e) =>
                    setFormData((prevState) => ({
                        ...prevState,
                        [element.id]: {
                            ...formData[element.id],
                            value: e.target.value
                        },
                    }))
                }
            />
        )
    }

    else if (type === 'Checkbox') {
        return (
            <div
                className={`w-full"
                    }`}
            >
                <p>{element.label}</p>
                {element.options.map(item => (
                    <Checkbox
                        key={item.id}
                        label={item.label}
                        value={item.value}
                        name={element.id}
                        checked={formData[element.id].value == item.id}
                        onChange={(e) => {
                            setFormData((prevState) => ({
                                ...prevState,
                                [element.id]: {
                                    ...formData[element.id],
                                    value: formData[element.id].value === item.id ? null : item.id
                                },
                            }))
                        }}
                    />
                ))}
            </div>
        )
    }

    else if (type === 'Label') {
        return (
            <p>{element.label}</p>
        )
    }
}