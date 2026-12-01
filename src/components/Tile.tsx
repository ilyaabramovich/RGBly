import { memo } from "react";

import type { Color } from "../color";

export default memo(function Tile({ color, isNext }: { color: Color | null; isNext?: boolean }) {
  if (color === null) {
    return (
      <li
        aria-label="Empty tile"
        aria-roledescription="tile"
        aria-current={isNext ? "step" : undefined}
        className="grid place-items-center after:size-2 after:rounded-full after:bg-gray-400 aria-[current]:after:size-3 aria-[current]:after:bg-black"
      />
    );
  }

  const formattedColor = color.toString();

  return (
    <li
      aria-label={formattedColor}
      aria-roledescription="tile"
      style={{ backgroundColor: formattedColor }}
    />
  );
});
