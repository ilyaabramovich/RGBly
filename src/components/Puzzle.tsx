import { useCallback, useState } from "react";

import type { Color } from "../color";
import type { Control } from "../controls";

import { MAX_MOVES } from "../config";
import { applyControl } from "../controls";
import { GAME_STATUS } from "../game";
import ControlPad from "./ControlPad";
import DebugOverlay from "./DebugOverlay";
import GameBoard from "./GameBoard";
import GameToolbar from "./GameToolbar";
import Tile from "./Tile";

type PuzzleProps = {
  initialColor: Color;
  targetColor: Color;
  moves: Color[];
  onMovesChange: (update: (moves: Color[]) => Color[]) => void;
  onNewPuzzle?: (() => void) | undefined;
};

export default function Puzzle({
  initialColor,
  targetColor,
  moves,
  onMovesChange: setMoves,
  onNewPuzzle,
}: PuzzleProps) {
  const currentColor = moves.at(-1) ?? initialColor;
  const isOver = moves.length >= MAX_MOVES;
  const hasWon = isOver && currentColor.equals(targetColor);
  const status = isOver ? (hasWon ? GAME_STATUS.won : GAME_STATUS.lost) : null;
  const [previewed, setPreviewed] = useState<Control | null>(null);
  // Derived from the current color, so a held hover or focus keeps previewing after each move.
  const previewColor = previewed && !isOver ? applyControl(currentColor, previewed) : null;

  const handleMove = (nextColor: Color) => {
    setMoves((moves) => (moves.length >= MAX_MOVES ? moves : [...moves, nextColor]));
  };

  // Only the control that started a preview may end it, so a stale leave or blur is ignored.
  const handlePreview = useCallback((control: Control, on: boolean) => {
    setPreviewed((p) => (on ? control : p === control ? null : p));
  }, []);

  const handleUndo = useCallback(() => {
    setMoves((moves) => moves.slice(0, -1));
  }, [setMoves]);

  const handleRestart = useCallback(() => {
    setMoves(() => []);
  }, [setMoves]);

  return (
    <div className="flex w-full flex-col gap-4">
      <GameBoard from={initialColor} to={targetColor} status={status}>
        {Array.from({ length: MAX_MOVES }, (_, idx) => (
          <Tile
            key={idx}
            color={moves[idx] ?? null}
            isNext={idx === moves.length}
            previewColor={idx === moves.length ? previewColor : null}
          />
        ))}
      </GameBoard>
      {import.meta.env.DEV && <DebugOverlay colors={[currentColor, targetColor]} />}
      <GameToolbar
        canUndo={moves.length > 0}
        onUndo={handleUndo}
        onRestart={handleRestart}
        onNewPuzzle={onNewPuzzle}
      />
      <ControlPad
        color={currentColor}
        isOver={isOver}
        onMove={handleMove}
        onPreview={handlePreview}
      />
    </div>
  );
}
