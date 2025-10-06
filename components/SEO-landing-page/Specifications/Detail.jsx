import styled from "@emotion/styled";

export const Label = styled.span`
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.1px;
  color: #805600;
  text-transform: capitalize;
`;
const Text = styled.span`
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.1px;
  color: #000000;
  white-space: pre-line;
`;

const Detail = ({ children, breakLine }) => {
  const nextLine = (str) => {
    let splitStr = str.replace(/On/g, "<br/>On");
    splitStr = str.split("on");
    if (splitStr.length > 2) {
      splitStr[2] = "\non" + splitStr[2];
      str = splitStr.join("on");
    }
    return str;
  };

  const text = breakLine ? nextLine(children) : children;
  <Text dangerouslySetInnerHTML={{ __html: text }} />;
  return <Text>{children}</Text>;
};
export default Detail;
