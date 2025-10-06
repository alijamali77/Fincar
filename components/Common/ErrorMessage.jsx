

function ErroMessage({children,className}) {
  return <span className={`text-12px text-red-500 ${className}`} >{children}</span>;
}

export default ErroMessage;
