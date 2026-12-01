import { memo } from "react";

import type { Color } from "../color";

// The color square grows out of the empty-slot marker on a move and shrinks back into it on undo.
export default memo(function Tile({ color, isNext }: { color: Color | null; isNext?: boolean }) {
  const formattedColor = color?.toString();

  return (
    <li
      aria-label={formattedColor ?? "Empty tile"}
      aria-roledescription="tile"
      aria-current={isNext ? "step" : undefined}
      className={`grid place-items-center after:transition-all after:duration-200 after:ease-out motion-reduce:after:transition-none ${
        formattedColor
          ? "after:size-full after:bg-(--tile)"
          : "after:size-2 after:bg-gray-400 aria-[current]:after:size-3 aria-[current]:after:bg-black"
      }`}
      style={formattedColor ? ({ "--tile": formattedColor } as React.CSSProperties) : undefined}
    />
  );
});
