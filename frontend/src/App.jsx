
import { useState } from "react";
import {
  LayoutDashboard, CheckCircle2, Clock, ListTodo,
  Plus, Search, Bell, CalendarDays, MoreVertical,
  Pencil, Trash2, CircleCheck, Menu
} from "lucide-react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete project documentation", priority: "High", status: "In Progress", date: "2026-12-24" },
    { id: 2, title: "Prepare portfolio website", priority: "Medium", status: "Pending", date: "2026-12-26" },
    { id: 3, title: "Review React components", priority: "Low", status: "Completed", date: "2026-12-20" },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const progress = tasks.filter(t => t.status === "In Progress").length;

  const visibleTasks = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || t.status === filter)
  );

  function saveTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editing) {
      setTasks(tasks.map(t => t.id === editing
        ? { ...t, title, priority, date }
        : t
      ));
    } else {
      setTasks([...tasks, {
        id: Date.now(), title, priority,
        date, status: "Pending"
      }]);
    }

    setTitle("");
    setPriority("Medium");
    setDate("");
    setEditing(null);
    setShowForm(false);
  }

  function editTask(task) {
    setEditing(task.id);
    setTitle(task.title);
    setPriority(task.priority);
    setDate(task.date);
    setShowForm(true);
  }

  function deleteTask(id) {
    if (window.confirm("Delete this task?")) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  }

  function changeStatus(id, status) {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><ListTodo /></div>
          <span>TaskFlow<span className="purple">.</span></span>
        </div>

        <p className="side-label">WORKSPACE</p>
        <button className="nav active"><LayoutDashboard /> Dashboard</button>
        <button className="nav" onClick={() => setFilter("All")}><ListTodo /> All Tasks</button>
        <button className="nav" onClick={() => setFilter("Pending")}><Clock /> Pending</button>
        <button className="nav" onClick={() => setFilter("Completed")}><CheckCircle2 /> Completed</button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">M</div>
            <div><strong>Mahalakshmi</strong><small>Workspace</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="welcome">WORKSPACE / OVERVIEW</span>
            <h1>Dashboard</h1>
          </div>
          <div className="top-actions">
            <button className="icon-btn"><Bell /></button>
            <div className="avatar">M</div>
          </div>
        </header>

        <section className="welcome-card">
          <div>
            <span className="welcome-tag">YOUR PRODUCTIVITY SPACE</span>
            <h2>Let's get things done.</h2>
            <p>Organize your work, track progress and achieve your goals.</p>
          </div>
          <button className="add-btn" onClick={() => {
            setEditing(null); setTitle(""); setPriority("Medium");
            setDate(""); setShowForm(true);
          }}><Plus size={18} /> Add New Task</button>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple-bg"><ListTodo /></div>
            <p>Total Tasks</p><h2>{tasks.length}</h2>
            <small>All your tasks</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange-bg"><Clock /></div>
            <p>Pending</p><h2>{pending}</h2>
            <small>Waiting to start</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue-bg"><Clock /></div>
            <p>In Progress</p><h2>{progress}</h2>
            <small>Currently working</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon green-bg"><CircleCheck /></div>
            <p>Completed</p><h2>{completed}</h2>
            <small>Successfully finished</small>
          </div>
        </section>

        <section className="task-section">
          <div className="section-heading">
            <div><h2>My Tasks</h2><p>Manage and track your daily activities.</p></div>
            <button className="add-btn small" onClick={() => {
              setEditing(null); setTitle(""); setPriority("Medium");
              setDate(""); setShowForm(true);
            }}><Plus size={16}/> New Task</button>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18}/>
              <input placeholder="Search tasks..." value={search}
                onChange={e => setSearch(e.target.value)} />
            </div>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="task-list">
            {visibleTasks.map(task => (
              <div className="task-row" key={task.id}>
                <div className="task-check">
                  <button className={task.status === "Completed" ? "checked" : ""}
                    onClick={() => changeStatus(task.id,
                      task.status === "Completed" ? "Pending" : "Completed")}>
                    {task.status === "Completed" && <CheckCircle2 size={19}/>}
                  </button>
                </div>
                <div className="task-info">
                  <strong className={task.status === "Completed" ? "done" : ""}>{task.title}</strong>
                  <span><CalendarDays size={13}/> {task.date || "No due date"}</span>
                </div>
                <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                <select className="status-select" value={task.status}
                  onChange={e => changeStatus(task.id, e.target.value)}>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <button className="row-action" onClick={() => editTask(task)}><Pencil size={16}/></button>
                <button className="row-action delete" onClick={() => deleteTask(task.id)}><Trash2 size={16}/></button>
              </div>
            ))}
            {visibleTasks.length === 0 && <p className="empty">No tasks found. Add a new task to get started!</p>}
          </div>
        </section>

        <footer>© 2026 TaskFlow. Built with React.</footer>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <form className="modal" onSubmit={saveTask}>
            <div className="modal-heading">
              <h2>{editing ? "Edit Task" : "Create New Task"}</h2>
              <button type="button" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <label>Task Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="Enter task title..." required />
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
            <label>Due Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} />
            <button className="add-btn submit-btn" type="submit">
              {editing ? "Save Changes" : "Create Task"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
