import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import {
  getWeddingAPI,
  updateWeddingAPI
} from '../services/allAPI';

function money(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

function Budget() {
  const [budget, setBudget] = useState('');
  const [spent, setSpent] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getWeddingAPI()
      .then((wedding) => {
        setBudget(wedding.budget || '');
        setSpent(wedding.spent || '');
      })
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load budget. Check that the server is running.');
      });
  }, []);

  const saveBudget = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      await updateWeddingAPI({
        budget: Number(budget),
        spent: Number(spent)
      });

      setMessage('Budget saved.');
    } catch (apiError) {
      console.error(apiError);
      setError('Could not save budget. Check that the server is running.');
    }
  };

  const percent = budget
    ? Math.min(100, (Number(spent) / Number(budget)) * 100)
    : 0;

  const categories = [
    ['Venue', 220000, 110000],
    ['Catering', 230000, 120000],
    ['Photography', 100000, 60000],
    ['Decoration', 100000, 75000],
    ['Makeup', 50000, 25000],
    ['Other', 100000, 75000]
  ];

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Budget management</h1>
      <p className="text-secondary">
        Track your wedding budget and spending.
      </p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <span className="text-secondary">Total budget</span>
            <strong className="h4 mt-2">{money(budget)}</strong>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <span className="text-secondary">Total spent</span>
            <strong className="h4 mt-2">{money(spent)}</strong>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 h-100">
            <span className="text-secondary">Remaining</span>
            <strong className="h4 mt-2">
              {money(Number(budget) - Number(spent))}
            </strong>
          </div>
        </div>
      </div>

      <div className="card shadow-sm p-4 mb-4">
        <h2 className="h5 fw-bold">Budget progress</h2>

        <div className="progress my-3">
          <div
            className="progress-bar bg-success"
            role="progressbar"
            style={{ width: `${percent}%` }}
            aria-valuenow={percent}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>

        <p className="text-secondary mb-0">
          {Math.round(percent)}% used · {money(Number(budget) - Number(spent))} remaining
        </p>
      </div>

      <form className="card shadow-sm p-4 mb-4" onSubmit={saveBudget}>
        <h2 className="h5 fw-bold">Update budget</h2>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Total budget (₹)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Total spent (₹)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              value={spent}
              onChange={(event) => setSpent(event.target.value)}
              required
            />
          </div>
        </div>

        <button className="btn btn-dark mt-3 align-self-start">
          Save budget
        </button>
      </form>

      <div className="card shadow-sm p-4">
        <h2 className="h5 fw-bold">Suggested category budget</h2>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Category</th>
                <th>Suggested budget</th>
                <th>Spent</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(([name, categoryBudget, categorySpent]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{money(categoryBudget)}</td>
                  <td>{money(categorySpent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Budget;