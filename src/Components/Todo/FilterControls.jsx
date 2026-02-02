export default function FilterControls({ filter, setFilter }) {

  const btn = (type) =>
    `px-3 py-1 rounded border text-sm
     ${filter === type
        ? "bg-blue-600 text-white"
        : "bg-white text-gray-600"}`;

  return (
    <div className="flex justify-center gap-3">

      <button
        className={btn("all")}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={btn("active")}
        onClick={() => setFilter("active")}
      >
        Active
      </button>

      <button
        className={btn("completed")}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>

    </div>
  );
}
