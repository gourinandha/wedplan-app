import { useEffect, useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';

import DashboardLayout from '../components/DashboardLayout';
import {
  getTasksAPI,
  addTaskAPI,
  updateTaskAPI,
  deleteTaskAPI
} from '../services/allAPI';

function showDate(date) {
  if (!date) return '—';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function Checklist() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Venue');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    getTasksAPI()
      .then(setTasks)
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load tasks. Check that the server is running.');
      });
  }, []);

  const addTask = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const newTask = await addTaskAPI({
        title,
        category,
        dueDate,
        priority,
        completed: false
      });

      setTasks([...tasks, newTask]);
      setTitle('');
      setDueDate('');
      setPriority('Medium');
    } catch (apiError) {
      console.error(apiError);
      setError('Could not add task. Check that the server is running.');
    }
  };

  const toggleTask = async (task) => {
    try {
      const updatedTask = await updateTaskAPI(task.id, {
        completed: !task.completed
      });

      setTasks(
        tasks.map((item) =>
          item.id === task.id ? updatedTask : item
        )
      );
    } catch (apiError) {
      console.error(apiError);
      setError('Could not update task.');
    }
  };

  const removeTask = async (taskId) => {
    try {
      await deleteTaskAPI(taskId);
      setTasks(tasks.filter((task) => task.id !== taskId));
    } catch (apiError) {
      console.error(apiError);
      setError('Could not delete task.');
    }
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Pending') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h1 className="h3 fw-bold">Wedding checklist</h1>
          <p className="text-secondary mb-0">
            Keep track of the little things.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      <form className="card shadow-sm p-3 mb-4" onSubmit={addTask}>
        <div className="row g-2">
          <div className="col-lg-4">
            <input
              className="form-control"
              placeholder="Task name"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="col-md-4 col-lg-2">
            <select
              className="form-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>Venue</option>
              <option>Photography</option>
              <option>Catering</option>
              <option>Decoration</option>
              <option>Guests</option>
              <option>Other</option>
            </select>
          </div>

          <div className="col-md-4 col-lg-2">
            <input
              className="form-control"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              required
            />
          </div>

          <div className="col-md-4 col-lg-2">
            <select
              className="form-select"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="col-lg-2">
            <button className="btn btn-dark w-100">
              <FaPlus className="me-2" />
              Add task
            </button>
          </div>
        </div>
      </form>

      <div className="card shadow-sm p-3">
        <div className="btn-group mb-3" role="group" aria-label="Task filter">
          {['All', 'Pending', 'Completed'].map((item) => (
            <button
              key={item}
              className={`btn ${
                filter === item ? 'btn-dark' : 'btn-outline-dark'
              }`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Task</th>
                <th>Category</th>
                <th>Due date</th>
                <th>Priority</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {visibleTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <input
                      className="form-check-input me-2"
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task)}
                    />
                    <span
                      className={
                        task.completed ? 'text-decoration-line-through' : ''
                      }
                    >
                      {task.title}
                    </span>
                  </td>
                  <td>{task.category}</td>
                  <td>{showDate(task.dueDate)}</td>
                  <td>{task.priority}</td>
                  <td>
                    <span
                      className={`badge ${
                        task.completed ? 'text-bg-dark' : 'text-bg-warning'
                      }`}
                    >
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm text-danger"
                      onClick={() => removeTask(task.id)}
                      aria-label="Delete task"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}

              {visibleTasks.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    No tasks in this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Checklist;