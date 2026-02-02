import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import TodoItem from "./TodoItem";
import FilterControls from "./FilterControls";

export default function TodoApp() {

  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("low");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      priority
    };

    setTasks([...tasks, newTask]);
    setText("");
    setPriority("low");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow space-y-4">

      <h2 className="text-xl font-bold text-center">
        Todo App
      </h2>

      {/* input section */}
      <div className="flex gap-2">

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 border px-3 py-2 rounded focus:outline-none focus:ring"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border px-2 py-2 rounded"
        >
          <option value="low">Low</option>
          <option value="high">High</option>
        </select>

        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <FilterControls
        filter={filter}
        setFilter={setFilter}
      />

      <div className="space-y-2">
        {filteredTasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
          />
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <p className="text-center text-gray-400 text-sm">
          No tasks
        </p>
      )}

    </div>
  );
}
