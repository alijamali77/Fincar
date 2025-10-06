function Text4Bold({children,className}) {
    return ( 
        <p className={`text-14px font-extrabold tracking-0.1 ${className}`}>
            {children}
        </p>
     );
}

export default Text4Bold;