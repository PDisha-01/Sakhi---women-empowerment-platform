function SakhiLogo({ size = 40, variant = "light" }) {
  const isLight = variant === "light";
  const ring = isLight ? "rgba(255,253,249,0.28)" : "rgba(61,16,41,0.12)";
  const bg = isLight
    ? "linear-gradient(135deg, #c84b31 0%, #b83b66 60%, #e5a93c 135%)"
    : "linear-gradient(135deg, #3d1029 0%, #8f2d56 65%, #c84b31 125%)";

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.34),
        background: bg,
        border: `1.5px solid ${ring}`,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: isLight
          ? "0 8px 20px rgba(0,0,0,0.18)"
          : "0 10px 24px rgba(61,16,41,0.22)",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.66)}
        height={Math.round(size * 0.66)}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer embracing lotus petals */}
        <path
          d="M18 5C14.5 10.5 13.5 16.5 18 24C22.5 16.5 21.5 10.5 18 5Z"
          fill="#FFFDF9"
        />
        <path
          d="M7.5 14C10 19.5 12.5 23 18 25.5C15.5 20 12.5 16.5 7.5 14Z"
          fill="#FBE2A4"
          fillOpacity="0.92"
        />
        <path
          d="M28.5 14C26 19.5 23.5 23 18 25.5C20.5 20 23.5 16.5 28.5 14Z"
          fill="#FBE2A4"
          fillOpacity="0.92"
        />
        {/* Grounding arc (protection / sisterhood) */}
        <path
          d="M6 25.5C9.5 29.5 13.5 31 18 31C22.5 31 26.5 29.5 30 25.5"
          stroke="#FFFDF9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="15.5" r="2.1" fill="#C84B31" />
      </svg>
    </div>
  );
}

export default SakhiLogo;
