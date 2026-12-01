import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCalendarAlt,
  FaWallet,
  FaUsers,
  FaClipboardList
} from 'react-icons/fa';

import DashboardLayout from '../components/DashboardLayout';
import {
  getWeddingAPI,
  getTasksAPI,
  getGuestsAPI
} from '../services/allAPI';

function formatDate(date) {
  if (!date) return 'No date set';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function money(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

function Dashboard() {
  const [wedding, setWedding] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [guests, setGuests] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getWeddingAPI(), getTasksAPI(), getGuestsAPI()])
      .then(([weddingData, taskData, guestData]) => {
        setWedding(weddingData);
        setTasks(taskData);
        setGuests(guestData);
      })
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load dashboard data. Check that the server is running.');
      });
  }, []);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const daysLeft = wedding
    ? Math.max(
        0,
        Math.ceil((new Date(wedding.date) - new Date()) / 86400000)
      )
    : 0;

  const budgetPercent = wedding?.budget
    ? Math.min(100, (wedding.spent / wedding.budget) * 100)
    : 0;

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 fw-bold">
            Hello, {localStorage.getItem('wedplan-user') || 'there'} ❤️
          </h1>
          <p className="text-secondary mb-0">
            Your wedding · {formatDate(wedding?.date)} · {wedding?.location}
          </p>
        </div>

        <Link to="/dashboard/tasks" className="btn btn-dark mt-3 mt-md-0">
          Add a task
        </Link>
      </div>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaCalendarAlt className="text-dark" />
            <span className="text-secondary mt-2">Days left</span>
            <strong className="h3">{daysLeft}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaWallet className="text-dark" />
            <span className="text-secondary mt-2">Budget</span>
            <strong className="h5">{money(wedding?.budget)}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaUsers className="text-dark" />
            <span className="text-secondary mt-2">Guests</span>
            <strong className="h3">{guests.length}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaClipboardList className="text-dark" />
            <span className="text-secondary mt-2">Tasks complete</span>
            <strong className="h3">
              {completedTasks}/{tasks.length}
            </strong>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm p-4 h-100">
            <div className="d-flex justify-content-between">
              <h2 className="h5 fw-bold">Wedding budget</h2>
              <Link to="/dashboard/budget">Manage</Link>
            </div>

            <p className="text-secondary">
              {money(wedding?.spent)} spent of {money(wedding?.budget)}
            </p>

            <div className="progress">
              <div
                className="progress-bar bg-dark"
                role="progressbar"
                style={{ width: `${budgetPercent}%` }}
                aria-valuenow={budgetPercent}
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>

            <p className="small text-secondary mt-2">
              {money((wedding?.budget || 0) - (wedding?.spent || 0))} remaining
            </p>

            <hr />

            <div className="d-flex justify-content-between align-items-center">
              <h2 className="h5 fw-bold">Upcoming tasks</h2>
              <Link to="/dashboard/tasks">View all</Link>
            </div>

            {tasks.slice(0, 4).map((task) => (
              <div className="border-bottom py-2" key={task.id}>
                {task.completed ? '✅' : '◯'} {task.title}
                <span className="float-end small text-secondary">
                  {formatDate(task.dueDate)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
              alt="Wedding table decoration"
              className="card-img-top img-fluid"
            />
            <div className="card-body">
              <h2 className="h5 fw-bold">Your wedding plans</h2>
              <p className="text-secondary">
                Keep your profile, guests, budget, and bookings up to date.
              </p>
              <Link to="/dashboard/profile" className="btn btn-dark">
                Edit wedding profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;