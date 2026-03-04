import { Flag, Pause, Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

const StopWatch = () => {
  // State for elapsed time (in milliseconds) triggers re-render when updated
  const [elapsedTime, setElapsedTime] = useState<number>(0);

  // State to track whether the stopwatch is running used to conditionally render buttons
  const [isRunning, setIsRunning] = useState<boolean>(false);
  //useRef instead of useState for timer ID
  //const [timerId, setTimerId] = useState<number | null>(null);
  // Now we use a ref because storing the interval ID does not need to cause re-renders.
  // The ref object persists across renders, and changing its .current property does not trigger a re-render.
  const timerIdRef = useRef<number | null>(null);

  // Laps state (unchanged)
  type Lap = {
    id: number;
    time: number;
  };
  const [laps, setLaps] = useState<Lap[]>([]);

  // Formatting functions (unchanged)
  const milliseconds = Math.floor((elapsedTime % 1000) / 10);
  const seconds = Math.floor((elapsedTime / 1000) % 60);
  const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
  const hours = Math.floor(elapsedTime / (1000 * 60 * 60));

  const handleStart = () => {
    //Check timerIdRef.current instead of timerId state
    if (timerIdRef.current !== null) return;

    setIsRunning(true);

    const id = window.setInterval(() => {
      setElapsedTime((prev) => prev + 10);
    }, 10);

    //Store the interval ID in the ref, not in state
    timerIdRef.current = id;
  };

  const handlePause = () => {
    //Access the current value from the ref
    if (timerIdRef.current === null) return;

    clearInterval(timerIdRef.current);
    // Reset the ref to null
    timerIdRef.current = null;
    setIsRunning(false);
  };

  const handleReset = () => {
    //Use ref to clear interval if it exists
    if (timerIdRef.current !== null) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }

    setElapsedTime(0);
    setIsRunning(false);
  };

  const handleLap = () => {
    if (!isRunning) return;

    setLaps((prevLaps) => [
      {
        id: prevLaps.length + 1,
        time: elapsedTime,
      },
      ...prevLaps,
    ]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="bg-blue-500/30 backdrop-blur-md rounded-xl px-10 py-8 shadow-lg text-white w-[320px] text-center">
        <h1 className="text-xl font-semibold mb-6">STOPWATCH</h1>

        {/* Time Display */}
        <div className="mb-6">
          <div className="flex justify-center gap-4 font-mono text-3xl tracking-wider">
            <div className="flex flex-col items-center">
              <span>{String(hours).padStart(2, "0")}</span>
              <span className="text-xs opacity-60 mt-1">HR</span>
            </div>
            <div className="flex flex-col items-center">
              <span>{String(minutes).padStart(2, "0")}</span>
              <span className="text-xs opacity-60 mt-1">MIN</span>
            </div>
            <div className="flex flex-col items-center">
              <span>{String(seconds).padStart(2, "0")}</span>
              <span className="text-xs opacity-60 mt-1">SEC</span>
            </div>
            <div className="flex flex-col items-center">
              <span>{String(milliseconds).padStart(2, "0")}</span>
              <span className="text-xs opacity-60 mt-1">MS</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-3">
          {!isRunning ? (
            <button
              onClick={handleStart}
              className="min-w-[90px] flex items-center justify-center gap-2 px-4 py-2 rounded bg-green-500 hover:bg-green-600 transition"
            >
              <Play size={18} />
              Start
            </button>
          ) : (
            <>
              <button
                onClick={handlePause}
                className="min-w-[90px] flex items-center justify-center gap-2 px-4 py-2 rounded bg-yellow-500 hover:bg-yellow-600 transition"
              >
                <Pause size={18} />
                Pause
              </button>
              <button
                onClick={handleLap}
                className="min-w-[90px] flex items-center justify-center gap-2 px-4 py-2 rounded bg-blue-500 hover:bg-blue-600 transition"
              >
                <Flag size={18} />
                Lap
              </button>
            </>
          )}
          <button
            onClick={handleReset}
            className="min-w-[90px] flex items-center justify-center gap-2 px-4 py-2 rounded bg-red-500 hover:bg-red-600 transition"
          >
            <RotateCcw size={18} />
            Reset
          </button>
        </div>

        {/* Lap List */}
        {laps.length > 0 && (
          <div className="mt-6 max-h-40 overflow-y-auto text-sm">
            {laps.map((lap) => {
              const ms = Math.floor((lap.time % 1000) / 10);
              const sec = Math.floor((lap.time / 1000) % 60);
              const min = Math.floor((lap.time / (1000 * 60)) % 60);
              const hr = Math.floor(lap.time / (1000 * 60 * 60));

              return (
                <div
                  key={lap.id}
                  className="flex justify-between px-2 py-1 border-b border-white/20"
                >
                  <span>Lap {lap.id}</span>
                  <span className="font-mono">
                    {String(hr).padStart(2, "0")}:{String(min).padStart(2, "0")}:
                    {String(sec).padStart(2, "0")}.{String(ms).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  )
};

export default StopWatch;
