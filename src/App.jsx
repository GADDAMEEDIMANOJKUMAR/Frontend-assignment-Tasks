import TodoApp from "./Components/Todo/TodoApp";
import UserForm from "./Components/Forms/UserForm";
import MultiProgressBar from "./Components/Progress/MultiProgressBar";
import CountdownTimer from "./Components/Timer/CountdownTimer";
import SearchList from "./Components/Search/SearchList";

export default function App() {
  return (
    <div className="
      min-h-screen
      flex
      justify-center
      items-start
      bg-gradient-to-br
      from-indigo-500
      via-purple-500
      to-pink-500
      py-12
    ">

      <div className="w-full max-w-5xl space-y-10 px-4">

        <h1 className="text-center text-3xl font-bold text-white">
          React Hooks Assignment Project
        </h1>

        <TodoApp />
        <UserForm />
        <MultiProgressBar />
        <CountdownTimer />
        <SearchList />

      </div>

    </div>
  );
}
