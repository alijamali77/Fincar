function Text1({children,className}) {
    return ( <p className={`text-32px leading-40px font-semibold ${className}`}>
        {children}
    </p> );
}

export default Text1;