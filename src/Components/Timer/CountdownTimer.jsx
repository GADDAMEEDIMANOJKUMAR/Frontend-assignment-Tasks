import { useEffect, useState } from "react";

const STORAGE_KEY = "advanced_timer_state";

export default function CountdownTimer() {

  const [timeLeft, setTimeLeft] = useState(0); // milliseconds
  const [status, setStatus] = useState("Stopped"); // Running | Paused | Stopped

  // -------- Load saved timer on mount --------
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && saved.status === "Running") {
      const passed = Date.now() - saved.lastUpdated;
      const newTime = Math.max(0, saved.remaining - passed);

      setTimeLeft(newTime);
      setStatus("Running");
    }

    if (saved && saved.status === "Paused") {
      setTimeLeft(saved.remaining);
      setStatus("Paused");
    }

  }, []);

  // -------- Main timer effect --------
  useEffect(() => {

    if (status !== "Running") return;

    const id = setInterval(() => {
      setTimeLeft((prev) => {

        const next = prev - 10;

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            remaining: next,
            status: "Running",
            lastUpdated: Date.now()
          })
        );

        if (next <= 0) {
          localStorage.removeItem(STORAGE_KEY);
          setStatus("Stopped");
          return 0;
        }

        return next;
      });
    }, 10);

    return () => clearInterval(id);

  }, [status]);

  // -------- Controls --------

  const start = () => {
    const initial = 10000; // 10 seconds
    setTimeLeft(initial);
    setStatus("Running");

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        remaining: initial,
        status: "Running",
        lastUpdated: Date.now()
      })
    );
  };

  const pause = () => {
    setStatus("Paused");

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        remaining: timeLeft,
        status: "Paused",
        lastUpdated: Date.now()
      })
    );
  };

  const resume = () => {
    setStatus("Running");

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        remaining: timeLeft,
        status: "Running",
        lastUpdated: Date.now()
      })
    );
  };

  const reset = () => {
    setStatus("Stopped");
    setTimeLeft(0);
    localStorage.removeItem(STORAGE_KEY);
  };

  const seconds = (timeLeft / 1000).toFixed(2);

  return (
    <div
      className="
        max-w-sm
        mx-auto
        bg-white/80
        backdrop-blur
        border border-white/30
        p-6
        rounded-2xl
        shadow-xl
        space-y-6
        text-center
      "
    >

      <h2 className="text-xl font-bold text-gray-800">
        Advanced Countdown Timer
      </h2>

      <div className="flex flex-col items-center space-y-1">

        <span className="text-sm text-gray-600">
          Remaining Time
        </span>

        <span className="text-4xl font-mono font-bold text-gray-800">
          {seconds}s
        </span>

        <span className="text-xs text-gray-500">
          (millisecond precision)
        </span>

      </div>

      <div className="flex justify-center gap-3 flex-wrap">

        <button
          onClick={start}
          className="
            px-4 py-2
            rounded-lg
            text-white
            bg-gradient-to-r
            from-indigo-500
            to-purple-600
            hover:opacity-90
          "
        >
          Start
        </button>

        <button
          onClick={pause}
          disabled={status !== "Running"}
          className="
            px-4 py-2
            rounded-lg
            text-white
            bg-yellow-500
            disabled:opacity-50
          "
        >
          Pause
        </button>

        <button
          onClick={resume}
          disabled={status !== "Paused"}
          className="
            px-4 py-2
            rounded-lg
            text-white
            bg-green-600
            disabled:opacity-50
          "
        >
          Resume
        </button>

        <button
          onClick={reset}
          className="
            px-4 py-2
            rounded-lg
            text-white
            bg-red-600
            hover:bg-red-700
          "
        >
          Reset
        </button>

      </div>

      <div className="text-sm text-gray-600">
        Status :
        <span
          className={`ml-1 font-semibold
            ${
              status === "Running"
                ? "text-green-600"
                : status === "Paused"
                ? "text-yellow-600"
                : "text-gray-600"
            }
          `}
        >
          {status}
        </span>
      </div>

    </div>
  );
}
