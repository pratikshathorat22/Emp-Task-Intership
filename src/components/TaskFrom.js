import { useEffect, useState } from "react";
import TaskList from "./TaskList";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../services/TaskServices";

export default function TaskForm() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Time Calculation
  const calculateTotalTime = (start, end) => {
    const startDate = new Date(`1970-01-01T${start}:00`);
    const endDate = new Date(`1970-01-01T${end}:00`);

    const diff = (endDate - startDate) / (1000 * 60); // minutes
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;

    return `${hours} hr ${minutes} min`;
  };

  const handleSubmit = async () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Task name is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (!startTime) newErrors.startTime = "Start time is required";
    if (!endTime) newErrors.endTime = "End time is required";

    if (startTime && endTime && startTime >= endTime) {
      newErrors.endTime = "End time must be greater than Start time";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const totalTime = calculateTotalTime(startTime, endTime);

    const taskData = {
      name,
      description,
      startTime,
      endTime,
      totalTime
    };

    if (editingId) {
      await updateTask(editingId, taskData);
      setEditingId(null);
    } else {
      await createTask(taskData);
    }

    setName("");
    setDescription("");
    setStartTime("");
    setEndTime("");
    loadTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteTask(id);
      loadTasks();
    }
  };

  const handleEdit = (task) => {
    setName(task.name);
    setDescription(task.description);
    setStartTime(task.startTime);
    setEndTime(task.endTime);
    setEditingId(task.id);
  };

  return (
    <div className="container mt-4">

      <div className="card shadow p-4">
        <h4 className="text-center mb-3">
          {editingId ? "Edit Task" : "Add Task"}
        </h4>

        {/* Task Name */}
        <input
          type="text"
          className={`form-control mb-1 ${errors.name ? "is-invalid" : ""}`}
          placeholder="Task Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && (
          <div className="text-danger mb-2">{errors.name}</div>
        )}

        {/* Description */}
        <input
          type="text"
          className={`form-control mb-1 ${errors.description ? "is-invalid" : ""}`}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && (
          <div className="text-danger mb-2">{errors.description}</div>
        )}

        <div className="row mb-3">
          <div className="col">
            <input
              type="time"
              className={`form-control ${errors.startTime ? "is-invalid" : ""}`}
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
            {errors.startTime && (
              <div className="text-danger">{errors.startTime}</div>
            )}
          </div>

          <div className="col">
            <input
              type="time"
              className={`form-control ${errors.endTime ? "is-invalid" : ""}`}
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
            {errors.endTime && (
              <div className="text-danger">{errors.endTime}</div>
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            className={`btn ${editingId ? "btn-warning" : "btn-primary"} px-4`}
            onClick={handleSubmit}
          >
            {editingId ? "Update Task" : "Add Task"}
          </button>
        </div>

      </div>

      <TaskList
        tasks={tasks}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

    </div>
  );
}