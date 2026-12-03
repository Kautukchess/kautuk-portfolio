import Image from "next/image";

/** The rendered marble knight: ivory in light mode, black in dark mode. Decorative. */
export function Knight({ size }: { size: "hero" | "small" }) {
  const w = size === "hero" ? 640 : 240;
  const h = size === "hero" ? 1200 : 450;
  const sizes = size === "hero" ? "(max-width: 960px) 60vw, 320px" : "120px";
  return (
    <span className={`piece piece-${size}`} aria-hidden="true">
      <Image
        className="piece-white"
        src={`/pieces/knight-ivory-${w}.webp`}
        width={w}
        height={h}
        sizes={sizes}
        alt=""
        priority={size === "hero"}
      />
      <Image
        className="piece-black"
        src={`/pieces/knight-black-${w}.webp`}
        width={w}
        height={h}
        sizes={sizes}
        alt=""
      />
    </span>
  );
}
