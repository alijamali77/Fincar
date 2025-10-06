function Text3Bold({children,className}) {
    return ( <p className={`text-16px font-extrabold leading-24px tracking-0.15 ${className}`}>
        {children}
    </p> );
}

export default Text3Bold;