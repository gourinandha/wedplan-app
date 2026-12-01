import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRing } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "Couple",
  });

  const [error, setError] = useState("");

  const updateForm = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const submitForm = (event) => {
  event.preventDefault();
  setError("");

  if (form.password.length < 6) {
    setError("Password must have at least 6 characters.");
    return;
  }

  const savedAccounts = JSON.parse(
    localStorage.getItem("wedplan-accounts") || "[]"
  );

  const email = form.email.trim().toLowerCase();

  const emailAlreadyUsed = savedAccounts.some(
    (account) => account.email.toLowerCase() === email
  );

  if (emailAlreadyUsed) {
    setError("This email is already registered. Please log in.");
    return;
  }

  const newAccount = {
    name: form.name.trim(),
    email,
    phone: form.phone.trim(),
    password: form.password,
    role: form.role,
  };

  localStorage.setItem(
    "wedplan-accounts",
    JSON.stringify([...savedAccounts, newAccount])
  );

  navigate("/login");
};

  

  return (
    <>
      <Header />

      <main className="container py-5">
        <div className="card shadow-sm overflow-hidden">
          <div className="row g-0">
            <div className="col-md-5 bg-dark text-white p-4">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
                alt="Wedding flowers and decorations"
                className="img-fluid rounded mb-4"
              />
              <FaRing className="fs-2 mb-2" />
              <h2 className="h4">Start your wedding journey</h2>
              <p>Create your account and plan your special day.</p>
            </div>

            <div className="col-md-7 p-4 p-lg-5">
              <h1 className="h3 fw-bold">Create account</h1>
              <p className="text-secondary">
                Enter your details to get started.
              </p>

              <form onSubmit={submitForm}>
                <label className="form-label">Full name</label>
                <input
                  className="form-control mb-3"
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="Enter your name"
                  required
                />

                <label className="form-label">Email</label>
                <input
                  className="form-control mb-3"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateForm}
                  placeholder="Enter your email"
                  required
                />

                <label className="form-label">Phone number</label>
                <input
                  className="form-control mb-3"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateForm}
                  placeholder="Enter your phone number"
                  required
                />

                <label className="form-label">Password</label>
                <input
                  className="form-control mb-3"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={updateForm}
                  placeholder="At least 6 characters"
                  required
                />

                <label className="form-label d-block">I am a</label>

                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="role"
                    value="Couple"
                    checked={form.role === "Couple"}
                    onChange={updateForm}
                  />
                  <label className="form-check-label">Couple</label>
                </div>

                <div className="form-check form-check-inline mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="role"
                    value="Vendor"
                    checked={form.role === "Vendor"}
                    onChange={updateForm}
                  />
                  <label className="form-check-label">Vendor</label>
                </div>

                {error && <p className="text-danger">{error}</p>}

                <button type="submit" className="btn btn-dark w-100">
                  Register
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Already have an account? <Link to="/login">Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}


export default Register;