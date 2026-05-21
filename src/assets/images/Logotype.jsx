import * as React from "react"
const Logotype = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={100}
    height={100}
    fill="none"
    {...props}
  >
    <g clipPath="url(#a)">
      <path
        fill="#263238"
        d="M50 100c27.614 0 50-22.386 50-50S77.614 0 50 0 0 22.386 0 50s22.386 50 50 50Z"
      />
      <mask
        id="b"
        width={67}
        height={58}
        x={18}
        y={21}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: "luminance",
        }}
      >
        <path fill="#fff" d="M84.193 21.795H18.59v56.41h65.603v-56.41Z" />
      </mask>
      <g mask="url(#b)">
        <path
          fill="#fff"
          d="M25.862 21.795h31.56s26.771 2.21 26.771 27.915c0 24.577-23.555 28.495-23.555 28.495H18.59L48.853 46.92l-23.555-.564a4.376 4.376 0 0 1 0-7.257h40.387l-29.73 31.834H59.51S76.692 67.594 76.28 50c-.411-17.594-17.334-20.948-17.334-20.948H25.298s-3.918-4.467.564-7.257Z"
        />
      </g>
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h100v100H0z" />
      </clipPath>
    </defs>
  </svg>
)
export default Logotype
