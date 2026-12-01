import type { Color } from "../color";

import { CHANNELS } from "../color";
import { STEP } from "../config";
import ControlTile from "./ControlTile";

type ControlPadProps = {
  color: Color;
  isOver: boolean;
  onMove: (color: Color) => void;
};

export default function ControlPad({ color, isOver, onMove }: ControlPadProps) {
  return (
    <div
      className="mx-auto grid w-full max-w-80 grid-cols-[1.5rem_repeat(3,1fr)_1.5rem] items-center gap-4 [[inert]]:opacity-40"
      inert={isOver}
      data-testid="control-pad"
    >
      {CHANNELS.map(({ name }) => (
        <h2
          key={name}
          className="text-center text-sm leading-none font-semibold tracking-widest uppercase first:col-start-2"
        >
          {name}
        </h2>
      ))}
      {[1, -1].flatMap((delta) => [
        <span
          key={delta}
          aria-hidden="true"
          className="col-start-1 text-center text-2xl leading-none font-bold"
        >
          {delta > 0 ? "+" : "−"}
        </span>,
        ...CHANNELS.map(({ channel, name }) => (
          <ControlTile
            key={`${name}${delta}`}
            color={color.offsetChannel(channel, delta * STEP)}
            label={`${delta > 0 ? "Increase" : "Decrease"} ${name}`}
            onClick={onMove}
          />
        )),
      ])}
    </div>
  );
}
