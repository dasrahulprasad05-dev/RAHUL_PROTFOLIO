"use client";

export default function NeonSwimBackdrop({
  variant = "default",
}: {
  variant?: "default" | "intense";
}) {
  const opacityClass =
    variant === "intense"
      ? "opacity-65 dark:opacity-95"
      : "opacity-45 dark:opacity-80";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] ${opacityClass}`}
    >
      <div className="card-ambient-glow-primary" />
      <div className="card-ambient-glow-secondary" />
    </div>
  );
}
