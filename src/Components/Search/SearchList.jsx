import { useState } from "react";

const names = [
  "Manoj",
  "Anil",
  "Kiran",
  "Ramesh",
  "Suresh",
  "Ravi",
  "Vamsi",
  "Prasad",
  "Mahesh"
];

const highlightText = (text, query) => {
  if (!query.trim()) return text;

  const parts = text.split(new RegExp(`(${query})`, "gi"));

  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span
        key={index}
        className="
          bg-indigo-200
          text-indigo-800
          font-semibold
          px-1
          rounded
        "
      >
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );
};

export default function SearchList() {

  const [query, setQuery] = useState("");

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="
        max-w-md
        mx-auto
        bg-white/80
        backdrop-blur
        border
        border-white/30
        p-6
        rounded-2xl
        shadow-xl
        space-y-5
      "
    >

      <h2 className="text-center text-xl font-bold text-gray-800">
        Live Search With Highlight
      </h2>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">
          Search name
        </label>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a name..."
          className="
            w-full
            border
            border-gray-300
            rounded-lg
            px-3
            py-2
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
          "
        />
      </div>

      <p className="text-sm text-gray-600 text-center">
        Results :
        <span className="font-semibold text-gray-800 ml-1">
          {filteredNames.length}
        </span>
      </p>

      <div className="space-y-2">
        {filteredNames.length === 0 && (
          <p className="text-center text-gray-400 text-sm">
            No matching results
          </p>
        )}

        {filteredNames.map((name, index) => (
          <div
            key={index}
            className="
              border
              rounded-lg
              px-3
              py-2
              text-gray-700
              bg-white
              shadow-sm
            "
          >
            {highlightText(name, query)}
          </div>
        ))}
      </div>

    </div>
  );
}
