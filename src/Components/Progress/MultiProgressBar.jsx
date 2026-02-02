import { useState } from "react";

export default function MultiProgressBar() {

  const [values, setValues] = useState([25, 50, 75]);

  const updateValue = (index, val) => {
    const copy = [...values];
    const safe = Math.min(100, Math.max(0, Number(val)));
    copy[index] = safe;
    setValues(copy);
  };

  const total =
    values.reduce((sum, v) => sum + v, 0);

  const average =
    total / values.length;

  return (
    <div
      className="
        max-w-lg
        mx-auto
        bg-white/80
        backdrop-blur
        border border-white/30
        p-6
        rounded-2xl
        shadow-xl
        space-y-6
      "
    >

      <h2 className="text-center text-xl font-bold text-gray-800">
        Multi Input Progress Bar
      </h2>

      {/* Sub progress inputs */}
      <div className="space-y-4">

        {values.map((value, index) => (
          <div
            key={index}
            className="space-y-2"
          >

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Input {index + 1}
              </span>

              <span className="text-sm text-gray-600">
                {value}%
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={value}
              onChange={(e) =>
                updateValue(index, e.target.value)
              }
              className="
                w-full
                accent-indigo-600
                cursor-pointer
              "
            />

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-300
                  ${value < 40 ? "bg-red-500" : "bg-green-500"}
                `}
                style={{ width: `${value}%` }}
              />
            </div>

          </div>
        ))}

      </div>

      {/* Main progress */}
      <div className="space-y-2">

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-800">
            Overall Average
          </span>

          <span className="text-sm text-gray-700">
            {Math.round(average)}%
          </span>
        </div>

        <div className="w-full h-4 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="
              h-4
              rounded-full
              bg-gradient-to-r
              from-indigo-500
              via-purple-500
              to-pink-500
              transition-all
              duration-300
            "
            style={{ width: `${average}%` }}
          />
        </div>

      </div>

    </div>
  );
}
