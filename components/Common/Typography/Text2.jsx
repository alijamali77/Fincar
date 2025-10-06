function Text2({className,children}) {
    return ( <p className={`text-24px font-semibold font-roboto leading-32px ${className}`} >
        {children}
    </p> );
}

export default Text2;