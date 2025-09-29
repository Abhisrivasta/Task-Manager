import { useState } from "react";

function TaskItem({ id, title, description, status, priority, dueDate, toggleStatus, removeTask, updateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({ title, description, priority, dueDate });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "text-red-500 font-bold";
      case "medium": return "text-yellow-400";
      case "low": return "text-green-400";
      default: return "text-white";
    }
  };

  const handleChange = (e) => setEditedTask({ ...editedTask, [e.target.name]: e.target.value });
  const handleSave = () => { updateTask(id, editedTask); setIsEditing(false); };

  return (
    <div className="bg-gray-800/70 backdrop-blur-md p-4 rounded-xl shadow-lg text-white flex flex-col justify-between">
      {isEditing ? (
        <div className="space-y-2">
          <input className="w-full p-2 rounded-md bg-gray-900 text-white" type="text" name="title" value={editedTask.title} onChange={handleChange} />
          <input className="w-full p-2 rounded-md bg-gray-900 text-white" type="text" name="description" value={editedTask.description} onChange={handleChange} />
          <select className="w-full p-2 rounded-md bg-gray-900 text-white" name="priority" value={editedTask.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input className="w-full p-2 rounded-md bg-gray-900 text-white" type="date" name="dueDate" value={editedTask.dueDate} onChange={handleChange} />
          <div className="flex space-x-2 mt-2">
            <button onClick={handleSave} className="px-4 py-1 bg-green-500 rounded-md">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-1 bg-gray-500 rounded-md">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p>{description}</p>
          <p>Status: <span className="font-medium">{status}</span></p>
          <p>Due: <span className="font-medium">{dueDate}</span></p>
          <p className={getPriorityColor(priority)}>Priority: {priority}</p>
          <div className="flex space-x-2 mt-2">
            <button onClick={toggleStatus} className="px-3 py-1 bg-blue-500 rounded-md">Toggle Status</button>
            <button onClick={removeTask} className="px-3 py-1 bg-red-500 rounded-md">Delete</button>
            <button onClick={() => setIsEditing(true)} className="px-3 py-1 bg-yellow-400 rounded-md">Update</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
