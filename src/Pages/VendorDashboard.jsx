import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaCheckCircle,
  FaClock,
  FaStar,
} from "react-icons/fa";

import DashboardLayout from "../components/DashboardLayout";
import {
  getBookingsAPI,
  getVendorsAPI,
  updateBookingAPI,
} from "../services/allAPI";

function VendorDashboard() {
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedVendorId, setSelectedVendorId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    Promise.all([getVendorsAPI(), getBookingsAPI()])
      .then(([vendorData, bookingData]) => {
        const vendorList = Array.isArray(vendorData) ? vendorData : [];
        const bookingList = Array.isArray(bookingData) ? bookingData : [];

        setVendors(vendorList);
        setBookings(bookingList);

        const savedVendorId = localStorage.getItem("wedplan-vendor-id");
        const savedVendor = vendorList.find(
          (item) => String(item.id) === String(savedVendorId)
        );

        const accountName = (
          localStorage.getItem("wedplan-user") || ""
        ).toLowerCase();

        const matchingVendor = vendorList.find(
          (item) => (item.name || "").toLowerCase() === accountName
        );

        const initialVendor =
          savedVendor || matchingVendor || vendorList[0];

        if (initialVendor) {
          setSelectedVendorId(String(initialVendor.id));
        }
      })
      .catch((apiError) => {
        console.error(apiError);
        setError("Could not load the dashboard. Check that the server is running.");
      });
  }, []);

  const vendor = vendors.find(
    (item) => String(item.id) === String(selectedVendorId)
  );

  const vendorBookings = useMemo(() => {
    if (!vendor) return [];

    return bookings.filter((booking) => {
      if (booking.vendorId !== undefined && booking.vendorId !== null) {
        return String(booking.vendorId) === String(vendor.id);
      }

      return booking.vendorName === vendor.name;
    });
  }, [bookings, vendor]);

  const pendingCount = vendorBookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const completedCount = vendorBookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  const changeBookingStatus = async (bookingId, status) => {
    setError("");
    setNotice("");

    try {
      await updateBookingAPI(bookingId, { status });

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          String(booking.id) === String(bookingId)
            ? { ...booking, status }
            : booking
        )
      );

      setNotice(`Request ${status.toLowerCase()}.`);
    } catch (apiError) {
      console.error(apiError);
      setError("Could not update the request. Check that the server is running.");
    }
  };

  const selectVendor = (event) => {
    const vendorId = event.target.value;
    setSelectedVendorId(vendorId);
    localStorage.setItem("wedplan-vendor-id", vendorId);
  };

  const statusClass = (status) => {
    if (status === "Accepted" || status === "Completed") {
      return "text-bg-success";
    }

    if (status === "Declined") {
      return "text-bg-danger";
    }

    return "text-bg-warning";
  };

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h3 fw-bold">
            Welcome{vendor ? `, ${vendor.name}` : " to your vendor dashboard"}
          </h1>
          <p className="text-secondary mb-0">
            Review and respond to booking requests for your listing.
          </p>
        </div>

        {vendors.length > 0 && (
          <div>
            <label className="form-label mb-1" htmlFor="vendorListing">
              Vendor listing
            </label>
            <select
              id="vendorListing"
              className="form-select"
              value={selectedVendorId}
              onChange={selectVendor}
            >
              {vendors.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {error && <div className="alert alert-warning">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3 h-100">
            <FaBriefcase className="text-dark" />
            <span className="text-secondary mt-2">Total requests</span>
            <strong className="h3">{vendorBookings.length}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3 h-100">
            <FaClock className="text-warning" />
            <span className="text-secondary mt-2">Pending</span>
            <strong className="h3">{pendingCount}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3 h-100">
            <FaCheckCircle className="text-success" />
            <span className="text-secondary mt-2">Completed</span>
            <strong className="h3">{completedCount}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3 h-100">
            <FaStar className="text-warning" />
            <span className="text-secondary mt-2">Rating</span>
            <strong className="h3">{vendor?.rating || "—"}</strong>
          </div>
        </div>
      </div>

      {vendor && (
        <div className="card shadow-sm mb-4">
          <div className="row g-0 align-items-center">
            <div className="col-md-4">
              <img
                src={vendor.image}
                alt={vendor.name}
                className="img-fluid rounded-start"
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <span className="badge text-bg-light">
                  {vendor.category}
                </span>
                <h2 className="h5 fw-bold mt-2">{vendor.name}</h2>
                <p className="text-secondary">{vendor.description}</p>
                <Link
                  className="btn btn-outline-dark"
                  to={`/vendors/${vendor.id}`}
                >
                  View public profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="card shadow-sm p-3">
        <h2 className="h5 fw-bold">Booking requests</h2>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Couple</th>
                <th>Event date</th>
                <th>Message</th>
                <th>Status</th>
                <th>Respond</th>
              </tr>
            </thead>

            <tbody>
              {vendorBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.coupleName || booking.userName || "Couple"}</td>
                  <td>{booking.date || "—"}</td>
                  <td>{booking.message || "—"}</td>
                  <td>
                    <span className={`badge ${statusClass(booking.status)}`}>
                      {booking.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    {booking.status === "Pending" ? (
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-dark"
                          onClick={() =>
                            changeBookingStatus(booking.id, "Accepted")
                          }
                        >
                          Accept
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() =>
                            changeBookingStatus(booking.id, "Declined")
                          }
                        >
                          Decline
                        </button>
                      </div>
                    ) : (
                      <span className="text-secondary">Responded</span>
                    )}
                  </td>
                </tr>
              ))}

              {vendorBookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-secondary py-4">
                    No booking requests for this vendor listing yet.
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

export default VendorDashboard;