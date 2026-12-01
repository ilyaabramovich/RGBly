import type { Color } from "../color";

type ControlTileProps = {
  color: Color;
  label: string;
  onClick: (color: Color) => void;
};

export default function ControlTile({ color, label, onClick }: ControlTileProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => {
        onClick(color);
      }}
      className="aspect-square cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-safe:active:scale-95"
      style={{ backgroundColor: color.toString() }}
    />
  );
}
