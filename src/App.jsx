import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [todolist, settodolist] = useState(() => {
    const savedTasks = localStorage.getItem("todolist");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newtask, setnewtask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todolist));
  }, [todolist]);

  const handleonchange = (e) => setnewtask(e.target.value);

  const addtask = () => {
    if (!newtask.trim()) {
      alert("Task Cannot Be Empty");
      return;
    }
    const task = {
      id: todolist.length === 0 ? 1 : todolist[todolist.length - 1].id + 1,
      taskname: newtask.trim(),
    };
    settodolist([...todolist, task]);
    setnewtask("");
  };

  const deletetask = (id) => {
    settodolist(todolist.filter((task) => task.id !== id));
    if (editId === id) {
      setEditId(null);
      setEditText("");
    }
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) {
      alert("Task cannot be empty");
      return;
    }
    const updatedTasks = todolist.map((task) =>
      task.id === id ? { ...task, taskname: editText.trim() } : task
    );
    settodolist(updatedTasks);
    setEditId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="App">
      <h1 className="title">My To-Do List</h1>

      <div className="addtask">
        <input
          value={newtask}
          onChange={handleonchange}
          placeholder="Enter a new task..."
        />
        <button onClick={addtask} disabled={!newtask.trim()}>
          Add
        </button>
      </div>

      <div className="list">
        {todolist.length === 0 && <p className="no-tasks">No tasks yet!</p>}

        {todolist.map((task) => (
          <div key={task.id} className="task-item">
            {editId === task.id ? (
              <div className="edit-section">
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <div className="buttons">
                  <button className="save" onClick={() => saveEdit(task.id)}>
                    Save
                  </button>
                  <button className="cancel" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="task-display">
                <span className="task-name">{task.taskname}</span>
                <div className="buttons">
                  <button
                    className="edit"
                    onClick={() => startEdit(task.id, task.taskname)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deletetask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
