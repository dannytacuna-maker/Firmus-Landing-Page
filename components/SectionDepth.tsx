type SectionDepthProps = {
  variant?: "void" | "elevated" | "panel";
  className?: string;
};

/** Calm water atmosphere — soft ripples, grid, and warm wash for section depth. */
export function SectionDepth({
  variant = "void",
  className = "",
}: SectionDepthProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className={`absolute inset-0 ${
          variant === "elevated"
            ? "bg-[var(--bg-elevated)]"
            : variant === "panel"
              ? "bg-[rgba(250,247,245,0.96)]"
              : "bg-[var(--bg-void)]"
        }`}
      />

      <div className="water-base absolute inset-0" />
      <div className="water-caustic water-caustic-a absolute inset-[-10%]" />
      <div className="water-caustic water-caustic-b absolute inset-[-12%]" />
      <div className="water-ripple absolute inset-0" />
      <div className="water-sheen absolute inset-0" />
      <div className="depth-grid absolute inset-0 opacity-90" />
      <div className="water-floor absolute inset-x-0 bottom-0 h-1/2" />
      <div className="depth-noise absolute inset-0 opacity-[0.11] mix-blend-multiply" />
      <div className="water-vignette absolute inset-0" />
    </div>
  );
}
