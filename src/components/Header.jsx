import { Link } from 'react-router-dom';
import { FaRing } from 'react-icons/fa';

function Header() {
  const user = localStorage.getItem('wedplan-user');
  const role = localStorage.getItem('wedplan-role');

  let dashboardPath = '/dashboard';

  if (role === 'Vendor') {
    dashboardPath = '/vendor-dashboard';
  } else if (role === 'Admin') {
    dashboardPath = '/admin-dashboard';
  }

  const logout = () => {
    localStorage.removeItem('wedplan-user');
    localStorage.removeItem('wedplan-role');
    window.location.href = '/';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <FaRing className="me-2" />
          WedPlan
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#wedplanNavbar"
          aria-controls="wedplanNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="wedplanNavbar">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/vendors">Vendors</Link>
            <Link className="nav-link" to="/#how">How it works</Link>

            {user ? (
              <>
                <Link className="btn btn-outline-light ms-lg-2" to={dashboardPath}>
                  Dashboard
                </Link>
                <button className="btn btn-outline-light" onClick={logout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light ms-lg-2" to="/login">
                  Log in
                </Link>
                <Link className="btn btn-light ms-lg-2" to="/register">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;