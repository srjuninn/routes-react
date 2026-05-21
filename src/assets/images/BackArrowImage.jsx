import * as React from "react"
const BackArrow = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={50}
    height={50}
    fill="none"
    {...props}
  >
    <path
      fill="#EFEFED"
      d="M0 23.628v2.744C20.968 32.492 23.228 44.932 23.228 50h2.862c0-4.998-1.888-16.356-17.685-23.568H50v-2.854H8.405C24.202 16.356 26.09 4.998 26.09 0h-2.862c0 5.068-2.26 17.518-23.228 23.628Z"
    />
  </svg>
)
export default BackArrow
