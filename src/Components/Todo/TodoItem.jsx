export default function TodoItem({ task, onToggle }) {

  const badge =
    task.priority === "high"
      ? "bg-red-100 text-red-600"
      : "bg-green-100 text-green-600";

  return (
    <div className="flex items-center gap-3 p-3 border rounded-lg">

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="w-4 h-4"
      />

      <span
        className={`flex-1 ${
          task.completed
            ? "line-through text-gray-400"
            : "text-gray-700"
        }`}
      >
        {task.text}
      </span>

      <span
        className={`text-xs px-2 py-1 rounded ${badge}`}
      >
        {task.priority}
      </span>

    </div>
  );
}
