function Text4({children,className,onClick}) {
    return ( 
        <p onClick={onClick} className={`  text-14px font-medium tracking-0.1 ${className}`}>
            {children}
        </p>
     );
}

export default Text4;