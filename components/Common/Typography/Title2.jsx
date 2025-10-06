function Title2({ children, className }) {
    return (
      <h2 className={`font-semibold text-center text-32px leading-40px ${className}`}>
        {children}
      </h2>
    );
  }
  
  export default Title2;
  