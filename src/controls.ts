import type { Channel, Color } from "./color";

import { CHANNELS } from "./color";
import { STEP } from "./config";

export type Control = { channel: Channel; name: string; delta: 1 | -1 };

// One row of controls per direction: the + row, then the − row.
export const CONTROL_ROWS = ([1, -1] as const).map((delta) =>
  CHANNELS.map(({ channel, name }): Control => ({ channel, name, delta })),
);

export const applyControl = (color: Color, { channel, delta }: Control) =>
  color.offsetChannel(channel, delta * STEP);
