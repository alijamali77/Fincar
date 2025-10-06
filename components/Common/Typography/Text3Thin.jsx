function Text3Thin({ children, className }) {
  return (
    <p
      className={`text-16px font-normal leading-24px tracking-0.15 ${className}`}
    >
      {children}
    </p>
  );
}

export default Text3Thin;
