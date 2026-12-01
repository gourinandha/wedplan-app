import { useEffect, useState } from 'react';

import DashboardLayout from '../components/DashboardLayout';
import {
  getWeddingAPI,
  getTasksAPI
} from '../services/allAPI';

function formatDate(date) {
  if (!date) return 'No date set';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function Timeline() {
  const [wedding, setWedding] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getWeddingAPI(), getTasksAPI()])
      .then(([weddingData, taskData]) => {
        setWedding(weddingData);
        setTasks(taskData);
      })
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load timeline. Check that the server is running.');
      });
  }, []);

  const sortedTasks = [...tasks].sort((first, second) =>
    (first.dueDate || '').localeCompare(second.dueDate || '')
  );

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Wedding timeline</h1>
      <p className="text-secondary">
        Your key dates and tasks in one place.
      </p>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="card shadow-sm p-4">
        <div className="border-start border-success border-3 ps-3 py-2 mb-3">
          <span className="badge text-bg-success mb-2">Wedding day</span>
          <h2 className="h5 fw-bold mb-1">{formatDate(wedding?.date)}</h2>
          <p className="text-secondary mb-0">
            {wedding?.couple} · {wedding?.location}
          </p>
        </div>

        {sortedTasks.map((task) => (
          <div
            className="border-start border-success border-3 ps-3 py-2 mb-3"
            key={task.id}
          >
            <span
              className={`badge ${
                task.completed ? 'text-bg-success' : 'text-bg-warning'
              } mb-2`}
            >
              {task.completed ? 'Completed' : 'Upcoming'}
            </span>

            <h3 className="h6 fw-bold mb-1">{task.title}</h3>
            <p className="text-secondary mb-0">
              {formatDate(task.dueDate)} · {task.category}
            </p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Timeline;