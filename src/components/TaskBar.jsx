import TaskItem from "./TaskItem";

const TaskBar = ({ task, toggleStatus, removeTask, updateTask }) => {
  return (
    <>
      <div className="text-2xl font-bold text-white mb-4">Task List</div>
      <ul className="w-full max-w-3xl space-y-4">
        {task.map((t) => (
          <li
            key={t.id}
            className="bg-white/20 backdrop-blur-md rounded-xl p-4 shadow-lg"
          >
            <TaskItem
              id={t.id}
              title={t.title}
              description={t.description}
              status={t.status}
              priority={t.priority}
              dueDate={t.dueDate}
              toggleStatus={() => toggleStatus(t.id)}
              removeTask={() => removeTask(t.id)}
              updateTask={updateTask}
            />
          </li>
        ))}
      </ul>
    </>
  );
};

export default TaskBar;
