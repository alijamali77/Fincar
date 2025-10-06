function Text3({children,className}) {
    return ( <p className={`text-16px font-semibold leading-24px tracking-0.15 ${className}`}>
        {children}
    </p> );
}

export default Text3;