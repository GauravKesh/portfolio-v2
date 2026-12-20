import Image from "next/image";

export function BackgroundCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <Image
        src="/images/bg-bento.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40 invert transition-opacity duration-500 dark:opacity-80 dark:invert-0"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 50% 35%, transparent 30%, var(--bg) 100%)",
        }}
      />
    </div>
  );
}
