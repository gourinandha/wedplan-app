import { Link } from 'react-router-dom';
import { FaRing, FaFacebookF, FaInstagram, FaPinterestP } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <Link to="/" className="text-white text-decoration-none fw-bold fs-5">
              <FaRing className="me-2" />
              WedPlan
            </Link>
            <p className="text-white-50 mt-2 mb-0">
              Plan your wedding with joy.
            </p>
          </div>

          <div className="col-md-3">
            <h2 className="h6">Quick links</h2>
            <Link className="d-block text-white-50 text-decoration-none" to="/">
              Home
            </Link>
            <Link className="d-block text-white-50 text-decoration-none" to="/vendors">
              Vendors
            </Link>
            <Link className="d-block text-white-50 text-decoration-none" to="/dashboard">
              Dashboard
            </Link>
          </div>

          <div className="col-md-3">
            <h2 className="h6">Follow us</h2>
            <div className="d-flex gap-3">
              <a className="text-white" href="https://facebook.com" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a className="text-white" href="https://instagram.com" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a className="text-white" href="https://pinterest.com" aria-label="Pinterest">
                <FaPinterestP />
              </a>
            </div>
          </div>

          <div className="col-md-2">
            <h2 className="h6">Contact</h2>
            <a className="text-white-50" href="mailto:hello@wedplan.com">
              hello@wedplan.com
            </a>
          </div>
        </div>

        <hr className="border-secondary" />
        <p className="text-white-50 small mb-0">
          © {new Date().getFullYear()} WedPlan
        </p>
      </div>
    </footer>
  );
}

export default Footer;