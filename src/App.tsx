import { useCallback, useEffect, useState } from "react";

import type { Color } from "./color";
import type { GameMode } from "./game";

import Header from "./components/Header";
import Puzzle from "./components/Puzzle";
import { MAX_MOVES } from "./config";
import { Game } from "./game";

type Session = { game: Game; moves: Color[] };

const start = (mode: GameMode): Session => ({ game: new Game(mode), moves: [] });

function App() {
  const [mode, setMode] = useState<GameMode>("daily");
  // One session per mode, so switching away and back keeps each board's moves.
  const [sessions, setSessions] = useState(() => ({ daily: start("daily"), free: start("free") }));
  const { game, moves } = sessions[mode];

  useEffect(() => {
    const rollOver = () => {
      if (document.visibilityState === "visible") {
        setSessions((s) => (s.daily.game.isStale() ? { ...s, daily: start("daily") } : s));
      }
    };

    document.addEventListener("visibilitychange", rollOver);

    return () => document.removeEventListener("visibilitychange", rollOver);
  }, []);

  // Stable callbacks let the memoized Header and GameToolbar skip re-rendering on every move.
  const updateMoves = useCallback(
    (update: (moves: Color[]) => Color[]) => {
      setSessions((s) => ({ ...s, [mode]: { ...s[mode], moves: update(s[mode].moves) } }));
    },
    [mode],
  );

  const newPuzzle = useCallback(() => setSessions((s) => ({ ...s, free: start("free") })), []);

  return (
    <div className="flex min-h-dvh flex-col items-center gap-4 p-4">
      <Header gameMode={mode} onModeChange={setMode} />
      <main className="flex w-full max-w-md flex-1">
        <Puzzle
          key={game.id}
          initialColor={game.initialColor}
          targetColor={game.targetColor}
          moves={moves}
          onMovesChange={updateMoves}
          onNewPuzzle={mode === "free" ? newPuzzle : undefined}
        />
      </main>
      {/* Lives outside the keyed Puzzle so it persists and announces mode switches and new puzzles. */}
      <p className="sr-only" aria-live="polite" data-testid="announcer">
        {`Current color ${(moves.at(-1) ?? game.initialColor).describe()}. Target color ${game.targetColor.describe()}. ${MAX_MOVES - moves.length} moves left.`}
      </p>
      <footer>
        <small>
          Made by <a href="https://github.com/ilyaabramovich">@ilyaabramovich</a>
        </small>
      </footer>
    </div>
  );
}

export default App;
