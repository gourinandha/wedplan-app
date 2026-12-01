import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  getWeddingAPI,
  updateWeddingAPI,
} from "../services/allAPI";

const categories = [
  { name: "Venue", budgetShare: 0.25, spentShare: 100 / 465, color: "#3887d6" },
  { name: "Catering", budgetShare: 0.2875, spentShare: 120 / 465, color: "#58a98a" },
  { name: "Photography", budgetShare: 0.1, spentShare: 60 / 465, color: "#e5a347" },
  { name: "Decoration", budgetShare: 0.125, spentShare: 75 / 465, color: "#d87970" },
  { name: "Makeup", budgetShare: 0.0625, spentShare: 30 / 465, color: "#8c67bd" },
  { name: "Others", budgetShare: 0.175, spentShare: 80 / 465, color: "#77a6cf" },
];

const formatRupees = (amount) =>
  `₹${Math.max(0, Math.round(amount)).toLocaleString("en-IN")}`;

function BudgetPieChart({ budgetAmount }) {
  let previousPercentage = 0;

  return (
    <svg
      viewBox="0 0 100 100"
      width="230"
      height="230"
      role="img"
      aria-label="Pie chart showing wedding budget by category"
    >
      {categories.map((category) => {
        const percentage = category.budgetShare * 100;
        const circle = (
          <circle
            key={category.name}
            cx="50"
            cy="50"
            r="25"
            fill="transparent"
            stroke={category.color}
            strokeWidth="50"
            pathLength="100"
            strokeDasharray={`${percentage} ${100 - percentage}`}
            strokeDashoffset={-previousPercentage}
            transform="rotate(-90 50 50)"
          />
        );

        previousPercentage += percentage;
        return circle;
      })}
    </svg>
  );
}

function WeddingProfile() {
  const [form, setForm] = useState({
    couple: "",
    date: "",
    location: "",
    budget: "",
    spent: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getWeddingAPI()
      .then((wedding) => {
        setForm({
          couple: wedding.couple || "",
          date: wedding.date || "",
          location: wedding.location || "",
          budget: wedding.budget || "",
          spent: wedding.spent || "",
        });
      })
      .catch((apiError) => {
        console.error(apiError);
        setError("Could not load your profile. Check that the server is running.");
      });
  }, []);

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await updateWeddingAPI({
        ...form,
        budget: Number(form.budget),
        spent: Number(form.spent || 0),
      });

      setMessage("Wedding profile saved.");
    } catch (apiError) {
      console.error(apiError);
      setError("Could not save the profile. Check that the server is running.");
    }
  };

  const budget = Number(form.budget) || 0;
  const spent = Number(form.spent) || 0;
  const remaining = Math.max(budget - spent, 0);

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Wedding profile</h1>
      <p className="text-secondary">
        Review your budget and add the details for your special day.
      </p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <p className="text-secondary mb-1">Wedding budget</p>
              <h2 className="h4 mb-0">{formatRupees(budget)}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <p className="text-secondary mb-1">Total spent</p>
              <h2 className="h4 mb-0">{formatRupees(spent)}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <p className="text-secondary mb-1">Remaining</p>
              <h2 className="h4 mb-0">{formatRupees(remaining)}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 fw-bold mb-4">Budget by category</h2>

          <div className="row align-items-center g-4">
            <div className="col-lg-5 text-center">
              <BudgetPieChart budgetAmount={budget} />

              <div className="row row-cols-2 g-2 mt-2 text-start">
                {categories.map((category) => (
                  <div className="col" key={category.name}>
                    <span
                      className="d-inline-block rounded-circle me-2"
                      style={{
                        width: "12px",
                        height: "12px",
                        backgroundColor: category.color,
                      }}
                    />
                    <span>{category.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-7">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Budget</th>
                      <th>Spent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category) => (
                      <tr key={category.name}>
                        <td>
                          <span
                            className="d-inline-block rounded-circle me-2"
                            style={{
                              width: "10px",
                              height: "10px",
                              backgroundColor: category.color,
                            }}
                          />
                          {category.name}
                        </td>
                        <td>
                          {formatRupees(budget * category.budgetShare)}
                        </td>
                        <td>
                          {formatRupees(spent * category.spentShare)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form className="card shadow-sm p-4" onSubmit={saveProfile}>
        <h2 className="h5 fw-bold mb-3">Wedding details</h2>

        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Couple’s names</label>
            <input
              className="form-control"
              name="couple"
              value={form.couple}
              onChange={updateField}
              placeholder="Example: Gouri & Partner"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Wedding date</label>
            <input
              className="form-control"
              type="date"
              name="date"
              value={form.date}
              onChange={updateField}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Location</label>
            <input
              className="form-control"
              name="location"
              value={form.location}
              onChange={updateField}
              placeholder="City"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Total budget (₹)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              name="budget"
              value={form.budget}
              onChange={updateField}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Amount already spent (₹)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              name="spent"
              value={form.spent}
              onChange={updateField}
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-dark">
              Save profile
            </button>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}

export default WeddingProfile;