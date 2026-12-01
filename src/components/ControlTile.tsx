import type { Color } from "../color";

type ControlTileProps = {
  color: Color;
  label: string;
  onClick: (color: Color) => void;
  onPreview: (on: boolean) => void;
  children: React.ReactNode;
};

// Preview on hover, keyboard focus, or while a finger is held down. A touch that slides
// off turns into a scroll, which cancels the pointer: no click, and the preview clears.
export default function ControlTile({
  color,
  label,
  onClick,
  onPreview,
  children,
}: ControlTileProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        onClick(color);
      }}
      onPointerEnter={() => onPreview(true)}
      onPointerLeave={() => onPreview(false)}
      onPointerCancel={() => onPreview(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && onPreview(true)}
      onBlur={() => onPreview(false)}
      // Holding a finger down would otherwise open the long-press menu.
      onContextMenu={(e) => e.preventDefault()}
      className="aspect-square cursor-pointer touch-manipulation text-2xl leading-none font-bold select-none [-webkit-touch-callout:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-safe:active:scale-95"
      style={{ backgroundColor: color.toString(), color: color.contrasting().toString() }}
    >
      {children}
    </button>
  );
}
