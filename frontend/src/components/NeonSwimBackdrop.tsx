"use client";

export default function NeonSwimBackdrop({
  variant = "default",
}: {
  variant?: "default" | "intense";
}) {
  const opacityClass =
    variant === "intense"
      ? "opacity-45 dark:opacity-90"
      : "opacity-35 dark:opacity-75";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] ${opacityClass}`}
    >
      <div className="neon-swim-blob-1" />
      <div className="neon-swim-blob-2" />
      <div className="neon-swim-blob-3" />
    </div>
  );
}
