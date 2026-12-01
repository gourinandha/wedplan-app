import { useEffect, useState } from 'react';
import {
  FaStore,
  FaCalendarCheck,
  FaStar,
  FaUsers
} from 'react-icons/fa';

import DashboardLayout from '../components/DashboardLayout';
import {
  getVendorsAPI,
  getBookingsAPI,
  getGuestsAPI
} from '../services/allAPI';

function AdminDashboard() {
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [guests, setGuests] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => { Promise.all([getVendorsAPI(),getBookingsAPI(),getGuestsAPI()])

      .then(([vendorData, bookingData, guestData]) => {
        setVendors(vendorData);
        setBookings(bookingData);
        setGuests(guestData);
      })
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load admin dashboard. Check that the server is running.');
      });
  }, []);

  const averageRating = vendors.length
    ? (
        vendors.reduce((total, vendor) => total + Number(vendor.rating || 0), 0) /
        vendors.length
      ).toFixed(1)
    : '—';

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Admin dashboard</h1>
      <p className="text-secondary">
        Overview of WedPlan vendors, bookings, and guests.
      </p>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaStore className="text-dark" />
            <span className="text-secondary mt-2">Vendors</span>
            <strong className="h3">{vendors.length}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaCalendarCheck className="text-dark" />
            <span className="text-secondary mt-2">Booking requests</span>
            <strong className="h3">{bookings.length}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaStar className="text-warning" />
            <span className="text-secondary mt-2">Average rating</span>
            <strong className="h3">{averageRating}</strong>
          </div>
        </div>

        <div className="col-6 col-xl-3">
          <div className="card shadow-sm p-3 h-100">
            <FaUsers className="text-dark" />
            <span className="text-secondary mt-2">Guests</span>
            <strong className="h3">{guests.length}</strong>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm p-3 h-100">
            <h2 className="h5 fw-bold">Vendor directory</h2>

            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Vendor</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Location</th>
                  </tr>
                </thead>

                <tbody>
                  {vendors.map((vendor) => (
                    <tr key={vendor.id}>
                      <td>{vendor.name}</td>
                      <td>{vendor.category}</td>
                      <td><FaStar className="text-warning" /> {vendor.rating}</td>
                      <td>{vendor.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm p-3 h-100">
            <h2 className="h5 fw-bold">Recent booking requests</h2>

            {bookings.length === 0 ? (
              <p className="text-secondary">
                No booking requests have been sent yet.
              </p>
            ) : (
              bookings.slice(0, 6).map((booking) => (
                <div className="border-bottom py-2" key={booking.id}>
                  <strong>{booking.vendorName}</strong>
                  <div className="small text-secondary">
                    {booking.date || 'Date not selected'} · {booking.status}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;