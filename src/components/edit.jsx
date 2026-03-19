import { useState } from "react";

function Edit({ isOpen, onClose, Task, onUpdate }) {
  if (!isOpen) return null;
  const [Tasks, setTasks] = useState(Task.title);
  const [deadline, setDeadline] = useState(Task.deadline);
  const handleupdate = () => {
    let tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

    tasks = tasks.map((item) =>
      item.id === Task.id
        ? { ...item, title: Tasks, deadline: deadline }
        : item,
    );

    localStorage.setItem("Tasks", JSON.stringify(tasks));

    if (onUpdate) onUpdate(tasks); // 🔥 update UI

    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-2xl w-[600px] shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-green-700 font-bold"
        >
          ✕
        </button>

        <h2 className="text-3xl font-bold mb-6 text-slate-700">Edit</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-500 mb-1">Title</label>
            <input
              type="text"
              placeholder="Add a task title"
              value={Tasks}
              onChange={(e) => {
                setTasks(e.target.value);
              }}
              className="w-full border p-2 rounded required:*:z-0"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-500 mb-1">Deadline</label>
              <input
                type="date"
                className="w-auto border p-2 rounded text-gray-400"
                value={deadline}
                onChange={(e) => {
                  setDeadline(e.target.value);
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-10 py-2 border border-green-700 text-green-700 rounded-lg hover:bg-green-50"
          >
            Close
          </button>
          <button
            className="px-10 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800"
            onClick={handleupdate}
          >
            Update Task
          </button>
        </div>
      </div>
    </div>
  );
}

export default Edit;
