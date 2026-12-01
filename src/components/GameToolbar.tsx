import ActionButton from "./ActionButton";

type GameToolbarProps = {
  moveCount: number;
  onUndo: () => void;
  onRestart: () => void;
  onNewPuzzle?: (() => void) | undefined;
};

export default function GameToolbar({
  moveCount,
  onUndo,
  onRestart,
  onNewPuzzle,
}: GameToolbarProps) {
  return (
    <div className="flex justify-center gap-2">
      <ActionButton onClick={onUndo} disabled={moveCount === 0}>
        Undo
      </ActionButton>
      <ActionButton onClick={onRestart} disabled={moveCount === 0}>
        Reset
      </ActionButton>
      {onNewPuzzle && <ActionButton onClick={onNewPuzzle}>New puzzle</ActionButton>}
    </div>
  );
}
