import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import TaskItem from "./components/TaskItem";

import TaskModal from "./components/TaskModel";
import { useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    const savedTasks = localStorage.getItem("Tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);
  const [showModal, setShowModal] = useState(false);
  const handleAdd = () => {
    setShowModal(true);
  };
  const deleteTask = (idToDelete) => {
    // Filter keeps items that return 'true'
    // We want to keep every task UNLESS its id matches idToDelete
    const updatedTasks = tasks.filter((task) => task.id !== idToDelete);
    setTasks(updatedTasks); // Update state with the new filtered array
    localStorage.setItem("Tasks", JSON.stringify(updatedTasks));
  };
  const addTaskToList = (newTaskTitle, selectedDate) => {
    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      deadline: selectedDate,
      Completed:false
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("Tasks", JSON.stringify(updatedTasks));
  };
  const toggleTask = (id) => {
    let Tasks = JSON.parse(localStorage.getItem("Tasks")) || [];
    Tasks = Tasks.map((task) =>
      task.id === id ? { ...task, Completed: !task.Completed } : task,
    );
    localStorage.setItem("Tasks", JSON.stringify(Tasks));
    setTasks(Tasks);
  };
  const updateTasks = (updatedTasks) => {
  setTasks(updatedTasks);
};
  return (
    <>
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-200 rounded-2xl py-5 my-10">
        <Navbar />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-10 mb-5">
          <h1 className="text-2xl font-bold">Tasks</h1>
          <button
            className="bg-green-800 text-white px-4 py-2 w-40 rounded cursor-pointer hover:bg-green-600"
            onClick={handleAdd}
          >
            Add Task
          </button>
        </div>
        <TaskModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          addTaskToList={addTaskToList}
        />
        <div className="bg-white p-4 sm:p-5 rounded-2xl mx-2 sm:mx-0">
          {tasks.map((item) => (item.Completed===false?
            <TaskItem
              key={item.id}
              id={item.id}
              Task={item.title}
              Deadline={item.deadline}
              handledelete={() => deleteTask(item.id)}
              onToggle={()=>toggleTask(item.id)}
              onupdate={updateTasks}
              />
              :null))}
          <h1 className="text-xl font-bold mt-10 mb-5">Completed</h1>
          {tasks.map((item) => (item.Completed===true?
            <TaskItem
            key={item.id}
            Task={item.title}
            Deadline={item.deadline}
            handledelete={() => deleteTask(item.id)}
            onToggle={()=>toggleTask(item.id)}
            completed={item.Completed}
            onupdate={updateTasks}
            />
          :null))}
        </div>
      </div>
    </>
  );
}

export default App;
