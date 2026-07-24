function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const STATUS_DOT = {
  online: "bg-green-500",
  offline: "bg-outline",
  leave: "bg-orange-500",
};

// Presets use fully literal Tailwind class strings so the JIT compiler can find them.
const SIZE_PRESETS = {
  sm: { box: "w-8 h-8", text: "text-xs", dot: "w-2.5 h-2.5" },
  md: { box: "w-10 h-10", text: "text-xs", dot: "w-3 h-3" },
  lg: { box: "w-12 h-12", text: "text-sm", dot: "w-3.5 h-3.5" },
  xl: { box: "w-20 h-20", text: "text-xl", dot: "w-4 h-4" },
  xxl: { box: "w-32 h-32", text: "text-3xl", dot: "w-5 h-5" },
};

export default function Avatar({
  name,
  color = "bg-primary",
  size = "md",
  status,
  ring = false,
  square = false,
  className = "",
}) {
  const initials = getInitials(name);
  const preset = SIZE_PRESETS[size] || SIZE_PRESETS.md;

  return (
    <div className={`relative shrink-0 ${className}`}>
      <div
        className={`${preset.box} ${color} ${square ? "rounded-xl" : "rounded-full"} flex items-center justify-center text-white font-bold ${preset.text} ${
          ring ? "border-2 border-primary" : ""
        } ${square ? "border-4 border-white shadow-lg" : "shadow-sm"}`}
      >
        {initials}
      </div>
      {status && (
        <div
          className={`absolute bottom-0 right-0 ${preset.dot} ${STATUS_DOT[status]} border-2 border-white rounded-full`}
        />
      )}
    </div>
  );
}
