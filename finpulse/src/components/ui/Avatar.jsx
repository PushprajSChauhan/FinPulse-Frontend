import "./Avatar.css";

function Avatar({ name = "User", size = 38, className = "" }) {
  const safeName = typeof name && name.trim() ? name.trim() : "User";

  const initials = safeName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <span
      className={`avatar ${className}`.trim()}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
      role="img"
      aria-label={safeName}
    >
      {initials}
    </span>
  );
}

export default Avatar;
