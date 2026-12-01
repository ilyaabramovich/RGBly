import { memo } from "react";

import type { Color } from "../color";

type TileProps = { color: Color | null; isNext?: boolean; previewColor?: Color | null };

// The color square grows out of the empty-slot marker on a move and shrinks back into it on undo.
// A previewed move shows at half size, so it never reads as a move already made.
export default memo(function Tile({ color, isNext, previewColor }: TileProps) {
  const formattedColor = color?.toString();
  const fill = formattedColor ?? previewColor?.toString();

  return (
    <li
      aria-label={formattedColor ?? "Empty tile"}
      aria-roledescription="tile"
      aria-current={isNext ? "step" : undefined}
      className={`grid place-items-center after:transition-all after:duration-200 after:ease-out motion-reduce:after:transition-none ${
        formattedColor
          ? "after:size-full after:bg-(--tile)"
          : fill
            ? "after:size-1/2 after:bg-(--tile)"
            : "after:size-2 after:bg-black/15 aria-[current]:after:size-3 aria-[current]:after:bg-black"
      }`}
      style={fill ? ({ "--tile": fill } as React.CSSProperties) : undefined}
    />
  );
});
