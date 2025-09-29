import { useState } from "react";
import "./App.css";
import TaskBar from "./components/TaskBar";
import tasksData from "./data/tasks.json";
import TaskInput from "./components/TaskInput";
import Search from "./components/Search";

function App() {
  const [tasks, setTasks] = useState(tasksData);
  const [searchTask, setSearchTask] = useState("");
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState("all");

  function toggleStatus(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const newStatus = task.status === "completed" ? "todo" : "completed";
    updateTask(id, { status: newStatus });
  }

  async function addTask(newTask) {
    setTasks([...tasks, newTask]);
    try {
      const response = await fetch("http://localhost:5000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });
      if (!response.ok) throw new Error("Failed to add task to server");
      const data = await response.json();
      console.log("Task added:", data);
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
    try {
      const response = await fetch(`http://localhost:5000/delete/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete task");
      const data = await response.json();
      console.log("Task deleted:", data);
    } catch (error) {
      console.error(error);
    }
  }

  async function updateTask(id, updatedFields) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updatedFields } : task
      )
    );
    try {
      const response = await fetch(`http://localhost:5000/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      if (!response.ok) throw new Error("Failed to update task");
      const data = await response.json();
      console.log("Task updated:", data);
    } catch (error) {
      console.error(error);
    }
  }

  const handleSearch = (task) => setSearchTask(task);
  const handleStatusSearch = (isChecked) => setShowCompletedOnly(isChecked);
  const handlePrioritySearch = (selectedPriority) =>
    setPriorityFilter(selectedPriority);

  const filteredTasks = tasks.filter((task) => {
    const matchesText = task.title
      .toLowerCase()
      .includes(searchTask.toLowerCase());
    const matchesStatus = showCompletedOnly
      ? task.status === "completed"
      : true;
    const matchesPriority =
      priorityFilter === "all" ? true : task.priority === priorityFilter;
    return matchesText && matchesStatus && matchesPriority;
  });

  return (
      <div className="min-h-screen px-4 py-8 flex flex-col items-center space-y-6">
        {/* Title */}
        <h1 className="text-center text-4xl md:text-5xl lg:text-6xl font-extrabold">
          Task Manager
        </h1>

        {/* Search */}
        <div className="w-full max-w-4xl">
          <Search
            onSearch={handleSearch}
            onStatusFilterChange={handleStatusSearch}
            onPriorityFilterChange={handlePrioritySearch}
          />
        </div>

        {/* Task Input */}
        <div className="w-full max-w-4xl">
          <TaskInput addTask={addTask} />
        </div>

        {/* Task List */}
        <div className="w-full max-w-6xl">
          {filteredTasks.length > 0 ? (
            <TaskBar
              task={filteredTasks}
              toggleStatus={toggleStatus}
              removeTask={deleteTask}
              updateTask={updateTask}
            />
          ) : (
            <p className="text-white text-center mt-6 text-lg">
              No tasks found
            </p>
          )}
        </div>
      </div>
  );
}

export default App;
