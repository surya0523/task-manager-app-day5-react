// src/TaskManager.jsx
import React, { useState } from 'react';

function TaskManager() {
  const initialTasks = [
    { id: 1, text: 'Complete React mini project', completed: false },
    { id: 2, text: 'Review Tailwind layout', completed: false },
    { id: 3, text: 'Deploy to Render.com', completed: false },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Task Manager ✅</h2>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="h-5 w-5 text-blue-600"
              />
              <span
                className={`text-lg ${
                  task.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}
              >
                {task.text}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
