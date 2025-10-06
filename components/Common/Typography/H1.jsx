function H1({ children, className }) {
    return (
      <h1 className={`font-semibold text-center text-32px lg:text-57px leading-64px 4] ${className}`}>
        {children}
      </h1>
    );
  }
  
  export default H1;