import { useState } from "react";

export default function TaskList({ tasks, onDelete, onEdit }) {
  const [viewTask, setViewTask] = useState(null);

  if (!tasks || tasks.length === 0) {
    return <p className="mt-4">No tasks found</p>;
  }

  return (
    <div className="container mt-4">

      <h3 className="mb-3">Task List</h3>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th>Start</th>
            <th>End</th>
            <th>Total Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task, index) => (
            <tr key={task.id}>
              <td>{index + 1}</td>
              <td>{task.name}</td>
              <td>{task.description}</td>
              <td>{task.startTime}</td>
              <td>{task.endTime}</td>
              <td>{task.totalTime}</td>
              <td>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => setViewTask(task)}
                >
                  View
                </button>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* View Modal */}
      {viewTask && (
        <>
          <div className="modal show d-block">
            <div className="modal-dialog">
              <div className="modal-content">

                <div className="modal-header">
                  <h5 className="modal-title">Task Details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setViewTask(null)}
                  ></button>
                </div>

                <div className="modal-body">
                  <p><strong>Name:</strong> {viewTask.name}</p>
                  <p><strong>Description:</strong> {viewTask.description}</p>
                  <p><strong>Start:</strong> {viewTask.startTime}</p>
                  <p><strong>End:</strong> {viewTask.endTime}</p>
                  <p><strong>Total Time:</strong> {viewTask.totalTime}</p>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setViewTask(null)}
                  >
                    Close
                  </button>
                </div>

              </div>
            </div>
          </div>

          <div className="modal-backdrop show"></div>
        </>
      )}

    </div>
  );
}