
import Th from "./Table/Th";
import Tr from "./Table/Tr";

const subjects = [
  "Type",
  "Cost per week",
  "Cost saved",
  "EV",
  "Annual Kms",
  "Salary",
  "Term of lease",
  "Employer",
  "Employer Type",
  "Length Employment",
  "Fuel Cost/Liter",
  "Servicing/Maintenance cost",
  "Annual Tyres Cost",
  "Comprehensive Insurance Cost",
  "Roadside Assistance",
  "Registration/CTP costs",
  "Interest Rate",
];

function CompareTable({ quote1, quote2, height1, height2 }) {
  return (
    <div className="overflow-auto w-full ">
      {" "}
      <table
        className="w-auto border  border-brandBlue-100 "
        style={{ width: "2500px" }}
      >
        <thead>
          <tr className="border-b-2 border-brandBlue-100 pl-4">
            {subjects.map((subject) => (
              <Th>{subject}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {quote1 ? <Tr data={quote1} height={height1} /> : null}
          {quote2 ? <Tr data={quote2} height={height2} /> : null}
        </tbody>
      </table>
    </div>
  );
}

export default CompareTable;
