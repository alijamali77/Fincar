function BallotIcon({ color, width, height, className }) {
  return (
    <div className={className}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 31}
        height={height ? height : 31}
        viewBox="0 0 30 30"
        fill="none"
      >
        <path
          d="M16.25 9.375H22.5V11.875H16.25V9.375ZM16.25 18.125H22.5V20.625H16.25V18.125ZM23.75 3.75H6.25C4.875 3.75 3.75 4.875 3.75 6.25V23.75C3.75 25.125 4.875 26.25 6.25 26.25H23.75C25.125 26.25 26.25 25.125 26.25 23.75V6.25C26.25 4.875 25.125 3.75 23.75 3.75ZM23.75 23.75H6.25V6.25H23.75V23.75ZM13.75 7.5H7.5V13.75H13.75V7.5ZM12.5 12.5H8.75V8.75H12.5V12.5ZM13.75 16.25H7.5V22.5H13.75V16.25ZM12.5 21.25H8.75V17.5H12.5V21.25Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export default BallotIcon;
