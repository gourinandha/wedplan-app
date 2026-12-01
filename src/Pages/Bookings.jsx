import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../components/DashboardLayout';
import {
  getBookingsAPI,
  deleteBookingAPI
} from '../services/allAPI';

function formatDate(date) {
  if (!date) return '—';

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getBookingsAPI()
      .then(setBookings)
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load booking requests. Check that the server is running.');
      });
  }, []);

  const deleteBooking = async (bookingId) => {
    const confirmed = window.confirm('Delete this booking request?');

    if (!confirmed) return;

    try {
      await deleteBookingAPI(bookingId);

      setBookings((currentBookings) =>
        currentBookings.filter((booking) => booking.id !== bookingId)
      );
    } catch (apiError) {
      console.error(apiError);
      window.alert(
        'Could not delete the booking request. Check that the server is running.'
      );
    }
  };

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Booking requests</h1>
      <p className="text-secondary">
        Keep track of requests you sent to wedding vendors.
      </p>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="card shadow-sm p-3">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Event date</th>
                <th>Message</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.vendorName}</td>
                  <td>{formatDate(booking.date)}</td>
                  <td>{booking.message || '—'}</td>
                  <td>
                    <span className="badge text-bg-warning">
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteBooking(booking.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {bookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-secondary py-4">
                    No requests yet. <Link to="/vendors">Explore vendors</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Bookings;