function SelectedIcon({size}) {
  return (
    <svg
      width={size ? size : "19"}
      height={size ? size : "18"}
      viewBox="0 0 19 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Selected icon">
        <path
          id="icon"
          d="M6.99914 12.1274L3.87164 8.99988L2.80664 10.0574L6.99914 14.2499L15.9991 5.24988L14.9416 4.19238L6.99914 12.1274Z"
          fill="white"
        />
      </g>
    </svg>
  );
}

export default SelectedIcon;
