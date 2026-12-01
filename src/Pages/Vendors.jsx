import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

import DashboardLayout from "../components/DashboardLayout";
import { getVendorsAPI, getBookingsAPI } from "../services/allAPI";

const imageFallback =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85";

function getVendorImage(vendor) {
  return (
    vendor.image ||
    vendor.imageUrl ||
    vendor.photo ||
    vendor.coverImage ||
    imageFallback
  );
}

function getVendorPrice(vendor) {
  return Number(
    vendor.startingPrice ||
      vendor.price ||
      vendor.startingFrom ||
      vendor.cost ||
      0
  );
}

function formatPrice(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [location, setLocation] = useState("");
  const [maximumPrice, setMaximumPrice] = useState(200000);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getVendorsAPI(), getBookingsAPI()])
      .then(([vendorResponse, bookingResponse]) => {
        const vendorList = Array.isArray(vendorResponse)
          ? vendorResponse
          : Array.isArray(vendorResponse?.data)
            ? vendorResponse.data
            : [];

        const bookingList = Array.isArray(bookingResponse)
          ? bookingResponse
          : Array.isArray(bookingResponse?.data)
            ? bookingResponse.data
            : [];

        setVendors(vendorList);
        setBookings(bookingList);
        setError("");
      })
      .catch((apiError) => {
        console.error(apiError);
        setError(
          "Could not load vendors or booking statuses. Check that the server is running."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    const names = vendors
      .map((vendor) => vendor.category)
      .filter(Boolean);

    return ["All Categories", ...new Set(names)];
  }, [vendors]);

  const filteredVendors = vendors.filter((vendor) => {
    const searchText = search.trim().toLowerCase();
    const vendorName = (
      vendor.name ||
      vendor.businessName ||
      ""
    ).toLowerCase();
    const vendorLocation = (vendor.location || "").toLowerCase();
    const vendorCategory = (vendor.category || "").toLowerCase();
    const price = getVendorPrice(vendor);

    const matchesSearch =
      !searchText ||
      vendorName.includes(searchText) ||
      vendorLocation.includes(searchText) ||
      vendorCategory.includes(searchText);

    const matchesCategory =
      category === "All Categories" || vendor.category === category;

    const matchesLocation =
      !location.trim() ||
      vendorLocation.includes(location.trim().toLowerCase());

    const matchesPrice = price <= maximumPrice;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesPrice
    );
  });

  return (
    <DashboardLayout>
      <div className="container-fluid py-3">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <p className="text-dark fw-semibold mb-1">WEDPLAN MARKETPLACE</p>
            <h1 className="h2 fw-bold mb-2">Explore Vendors</h1>
            <p className="text-secondary mb-0">
              Find trusted vendors for your wedding day.
            </p>
          </div>

          <span className="text-secondary">
            {filteredVendors.length} vendors
          </span>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-lg-5">
            <label className="form-label">Search</label>
            <input
              className="form-control"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search vendor, service, or location"
            />
          </div>

          <div className="col-md-6 col-lg-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 col-lg-4">
            <label className="form-label">Location</label>
            <input
              className="form-control"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Example: Kochi"
            />
          </div>

          <div className="col-12">
            <label className="form-label d-flex justify-content-between">
              <span>Maximum starting price</span>
              <span className="fw-semibold">{formatPrice(maximumPrice)}</span>
            </label>
            <input
              className="form-range"
              type="range"
              min="20000"
              max="200000"
              step="5000"
              value={maximumPrice}
              onChange={(event) =>
                setMaximumPrice(Number(event.target.value))
              }
            />
          </div>
        </div>

        {loading && (
          <div className="alert alert-light border">Loading vendors...</div>
        )}

        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && filteredVendors.length === 0 && (
          <div className="alert alert-light border">
            No vendors match those filters. Try changing your search.
          </div>
        )}

        <div className="row g-4">
          {filteredVendors.map((vendor) => {
            const vendorId = vendor.id;
            const name = vendor.name || vendor.businessName || "Wedding Vendor";
            const rating = vendor.rating || "New";
            const price = getVendorPrice(vendor);

            const vendorBookings = bookings.filter(
              (booking) =>
                String(booking.vendorId) === String(vendorId)
            );

            const bookingStatus = vendorBookings.some((booking) =>
              ["Accepted", "Booked"].includes(booking.status)
            )
              ? "Booked"
              : vendorBookings.some(
                    (booking) => booking.status === "Pending"
                  )
                ? "Request pending"
                : "";

            return (
              <div className="col-md-6 col-xl-4" key={vendorId}>
                <article className="card h-100 shadow-sm border-0 overflow-hidden">
                  <Link
                    to={`/vendors/${vendorId}`}
                    className="ratio ratio-4x3"
                    aria-label={`View ${name}`}
                  >
                    <img
                      src={getVendorImage(vendor)}
                      alt={name}
                      className="card-img-top object-fit-cover"
                      onError={(event) => {
                        event.currentTarget.src = imageFallback;
                      }}
                    />
                  </Link>

                  <div className="card-body d-flex flex-column p-4">
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                      <span className="badge text-bg-light">
                        {vendor.category || "Wedding Service"}
                      </span>

                      {vendor.featured && (
                        <span className="badge text-bg-dark">Featured</span>
                      )}

                      {bookingStatus === "Booked" && (
                        <span className="badge text-bg-danger">Booked</span>
                      )}

                      {bookingStatus === "Request pending" && (
                        <span className="badge text-bg-warning">
                          Request pending
                        </span>
                      )}
                    </div>

                    <h2 className="h5 fw-bold mb-2">
                      <Link
                        to={`/vendors/${vendorId}`}
                        className="text-decoration-none text-dark"
                      >
                        {name}
                      </Link>
                    </h2>

                    <div className="d-flex align-items-center gap-3 mb-3 text-secondary">
                      <span>
                        <FaMapMarkerAlt className="me-1 text-dark" />
                        {vendor.location || "Location not listed"}
                      </span>
                      <span className="text-warning">
                        <FaStar className="me-1" />
                        {rating}
                      </span>
                    </div>

                    <p className="text-secondary flex-grow-1">
                      {vendor.description ||
                        "Contact this vendor to learn more about their wedding services."}
                    </p>

                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <div>
                        <small className="text-secondary d-block">
                          Starting from
                        </small>
                        <strong>{formatPrice(price)}</strong>
                      </div>

                      <Link
                        to={`/vendors/${vendorId}`}
                        className="btn btn-dark"
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Vendors;