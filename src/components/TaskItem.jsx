import { Clock, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import Edit from "./edit";

function TaskItem({ id, Task, Deadline, handledelete, onToggle, completed,onupdate}) {
  const [modal, setmodal] = useState(false);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-100 border border-gray-200 rounded-xl px-6 py-4 shadow-sm my-1">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          className="w-5 h-5"
          checked={completed}
          onChange={onToggle}
        />

        <span
          className={`text-lg font-semibold ${
            completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {Task}
        </span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-8 text-gray-500">
        <div className="flex items-center gap-2">
          <Clock size={18} />
          <span>{Deadline}</span>
        </div>

        {!completed ? (
          <>
            <button
              className="hover:text-gray-800"
              onClick={() => {
                setmodal(true);
              }}
            >
              <Pencil size={18} />
            </button>
            <Edit
              isOpen={modal}
              onClose={() => setmodal(false)}
              Task={{
                id: id,
                title: Task,
                deadline: Deadline,
              }}
              onUpdate={onupdate}
            />
          </>
        ) : null}
        <button className="hover:text-gray-800" onClick={handledelete}>
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
