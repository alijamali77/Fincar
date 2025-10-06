import PersonIcon from "@/components/Icon/Person";
import Title4 from "@/components/Common/Typography/Title4";
import AreaText from "@/components/Common/Form/AreaText";
import Input2 from "@/components/Common/Form/Input2";
import Text3Bold from "@/components/Common/Typography/Text3Bold";
import Subtitle2 from "@/components/Common/Typography/Subtitle2";
import Text2 from "@/components/Common/Typography/Text2";

function ApplicationFields(props) {
    const { fields, errors } = props;

    if (!fields || !fields.sections)
        return null;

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
                    <Text2 className="text-brandBlue mb-3">{section.title}</Text2>
                    <div className="grid grid-cols-12 gap-4">
                        {section.elements.map(element => (
                            <div key={element.id} className={`col-span-${element.cols}`}>
                                <Field element={element} />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            {errors &&
                Object.values(errors).map((error) => (
                    <span className="text-12px text-red-600 ">{error}</span>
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

function Field({ element }) {
    const type = element.type

    if (type === 'Text' || type === 'Number' || type === 'Email' || type === 'Dropdown' || type === 'Date') {
        return (
            <Input2
                value={element.submitted_value || 'N/A'}
                placeholder={element.placeholder || element.label}
                onChange={() =>{}}
                inputMode="text"
            />
        )
    }

    if (type === 'Currency') {
        return (
            <Input2
                value={element.submitted_value ? ('$' + element.submitted_value) : 'N/A'}
                placeholder={element.placeholder || element.label}
                onChange={() =>{}}
                inputMode="text"
            />
        )
    }

    else if (type === 'Textarea') {
        return (
            <AreaText
                placeholder={element.placeholder || element.label}
                value={element.submitted_value || 'N/A'}
                onChange={() =>{}}
                inputMode="textarea"
                rows="5"
            />
        )
    }

    else if (type === 'Label') {
        return (
            <p>{element.label}</p>
        )
    }
}