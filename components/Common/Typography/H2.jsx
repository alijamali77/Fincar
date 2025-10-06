function H2({ children, className }) {
    return (
      <h1 className={`font-semibold text-45px lg:text-35px leading-64px ${className}`}>
        {children}
      </h1>
    );
  }
  
  export default H2;