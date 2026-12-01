import type { Color } from "../color";
import type { Control } from "../controls";

import { CHANNELS } from "../color";
import { applyControl, CONTROL_ROWS } from "../controls";
import ControlTile from "./ControlTile";

type ControlPadProps = {
  color: Color;
  isOver: boolean;
  onMove: (color: Color) => void;
  onPreview: (control: Control, on: boolean) => void;
};

export default function ControlPad({ color, isOver, onMove, onPreview }: ControlPadProps) {
  return (
    <div
      className="mx-auto grid w-full max-w-60 grid-cols-3 gap-4 [[inert]]:opacity-40"
      inert={isOver}
      data-testid="control-pad"
    >
      {CHANNELS.map(({ name }) => (
        <h2
          key={name}
          className="text-center text-sm leading-none font-semibold tracking-widest uppercase"
        >
          {name}
        </h2>
      ))}
      {CONTROL_ROWS.flat().map((control) => (
        <ControlTile
          key={`${control.name}${control.delta}`}
          color={applyControl(color, control)}
          label={`${control.delta > 0 ? "Increase" : "Decrease"} ${control.name}`}
          onClick={onMove}
          onPreview={(on) => onPreview(control, on)}
        >
          {control.delta > 0 ? "+" : "−"}
        </ControlTile>
      ))}
    </div>
  );
}
