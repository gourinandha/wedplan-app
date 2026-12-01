import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRing } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitForm = (event) => {
    event.preventDefault();
    setError("");

    const savedAccounts = JSON.parse(
      localStorage.getItem("wedplan-accounts") || "[]"
    );

    const account = savedAccounts.find(
      (savedAccount) =>
        savedAccount.email.toLowerCase() === email.trim().toLowerCase() &&
        savedAccount.password === password
    );

    if (!account) {
      setError("Account not found or password is incorrect. Register first.");
      return;
    }

    localStorage.setItem("wedplan-user", account.name);
    localStorage.setItem("wedplan-role", account.role);

    if (account.role === "Vendor") {
      navigate("/vendor-dashboard");
    } else {
      navigate("/dashboard");
    }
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
              <h2 className="h4">Welcome back</h2>
              <p>Log in to continue your wedding journey.</p>
            </div>

            <div className="col-md-7 p-4 p-lg-5">
              <h1 className="h3 fw-bold">Log in</h1>
              <p className="text-secondary">Enter your registered account details.</p>

              <form onSubmit={submitForm}>
                <label className="form-label">Email</label>
                <input
                  className="form-control mb-3"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  required
                />

                <label className="form-label">Password</label>
                <input
                  className="form-control mb-3"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                />

                {error && <p className="text-danger">{error}</p>}

                <button type="submit" className="btn btn-dark w-100">
                  Log in
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Don’t have an account? <Link to="/register">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;