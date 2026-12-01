import { memo } from "react";

import ActionButton from "./ActionButton";

type GameToolbarProps = {
  canUndo: boolean;
  onUndo: () => void;
  onRestart: () => void;
  onNewPuzzle?: (() => void) | undefined;
};

function GameToolbar({ canUndo, onUndo, onRestart, onNewPuzzle }: GameToolbarProps) {
  return (
    <div className="flex justify-center gap-2">
      <ActionButton onClick={onUndo} disabled={!canUndo}>
        Undo
      </ActionButton>
      <ActionButton onClick={onRestart} disabled={!canUndo}>
        Reset
      </ActionButton>
      {onNewPuzzle && <ActionButton onClick={onNewPuzzle}>New puzzle</ActionButton>}
    </div>
  );
}

export default memo(GameToolbar);
