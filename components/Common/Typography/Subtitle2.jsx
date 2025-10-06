function Subtitle2({ className, children }) {
    return (
      <p
        className={`${className} text-15px font-normal font-roboto tracking-0.25 leading-20px `}
      >
        {children}
      </p>
    );
  }
  
  export default Subtitle2;