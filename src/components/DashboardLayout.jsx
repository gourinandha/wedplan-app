import { Link, NavLink } from 'react-router-dom';
import {FaRing,FaHome,FaWallet,FaClipboardList,FaUsers,FaBriefcase,FaStore,FaClock,FaCog,FaSignOutAlt} from 'react-icons/fa';

function DashboardLayout({ children }) {
  const role = localStorage.getItem('wedplan-role') || 'Couple';

  const coupleLinks = [
  ["/dashboard", "Dashboard", <FaHome />],
  ["/dashboard/profile", "Wedding Profile", <FaRing />],
  ["/dashboard/budget", "Budget", <FaWallet />],
  ["/dashboard/tasks", "Checklist", <FaClipboardList />],
  ["/dashboard/guests", "Guests", <FaUsers />],
  ["/dashboard/bookings", "Bookings", <FaBriefcase />],
  ["/vendors", "Explore Vendors", <FaStore />],
  ["/dashboard/timeline", "Timeline", <FaClock />],
];

  const vendorLinks = [
  ["/vendor-dashboard", "Vendor Dashboard", <FaHome />],
  ["/dashboard/bookings", "Booking Requests", <FaBriefcase />],
];

  const adminLinks = [
    ['/admin-dashboard', 'Admin Dashboard', <FaHome />],
    ['/vendors', 'Vendor Marketplace', <FaStore />],
    ['/dashboard/bookings', 'Bookings', <FaBriefcase />]
  ];

  const links =role === 'Vendor' ?
   vendorLinks: role === 'Admin'?
    adminLinks: coupleLinks;

  const settingsPath = role === 'Vendor'?
   '/vendor-dashboard': role === 'Admin'?
    '/admin-dashboard': '/dashboard/profile';

  const logout = () => {
    localStorage.removeItem('wedplan-user');
    localStorage.removeItem('wedplan-role');
    window.location.href = '/';
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        <aside className="col-md-3 col-lg-2 bg-dark text-white p-3">
          <Link to="/" className="navbar-brand text-white fw-bold d-block mb-4"><FaRing className="me-2" />WedPlan</Link>

          <nav className="nav flex-column gap-1">
            {links.map(([path, label, icon]) => (
              <NavLink
                end
                key={path}
                to={path}
                className={({ isActive }) =>
                  `nav-link text-white rounded ${
                    isActive ? 'bg-dark' : ''
                  }`
                }
              >
                {icon}
                <span className="ms-2">{label}</span>
              </NavLink>
            ))}
          </nav>

          <hr className="border-secondary" />

          <Link className="nav-link text-white" to={settingsPath}>
            <FaCog />
            <span className="ms-2">Settings</span>
          </Link>

          <button className="btn text-white mt-2" onClick={logout}>
            <FaSignOutAlt />
            <span className="ms-2">Log out</span>
          </button>
        </aside>

        <main className="col-md-9 col-lg-10 bg-light p-3 p-lg-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <input
              className="form-control w-50"
              placeholder="Search..."
              aria-label="Search"
            />
            <span className="fw-semibold">
              {localStorage.getItem('wedplan-user') || 'Guest'}
            </span>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;