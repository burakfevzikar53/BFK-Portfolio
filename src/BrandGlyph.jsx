export default function BrandGlyph({ fill = "currentColor" }) {
  return (
    <g fill={fill} transform="translate(6 2) skewX(-11)">
      <path
        fillRule="evenodd"
        d="M0 0H16Q28 0 22 12L20 14Q25 16 23 22Q22 28 14 28H0ZM7 6V11H14Q19 8 15 6ZM7 17V22H14Q19 19 15 17Z"
      />
      <path d="M26 0H48V6H33V11H46V17H33V28H26ZM50 0H57V11L67 0H76L63 14L75 28H65L57 18V28H50Z" />
      <circle cx="80" cy="24.5" r="3.6" fill="#8f79ff" />
    </g>
  );
}
