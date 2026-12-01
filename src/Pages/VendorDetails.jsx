import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";

import DashboardLayout from "../components/DashboardLayout";
import { getVendorsAPI, addBookingAPI } from "../services/allAPI";

const fallbackImage =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85";

const sampleGallery = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=700&q=80",
];

function VendorDetails() {
  const { id } = useParams();

  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("About");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    getVendorsAPI()
      .then((response) => {
        const vendorList = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
            ? response.data
            : [];

        const selectedVendor = vendorList.find(
          (item) => String(item.id) === String(id)
        );

        setVendor(selectedVendor || null);
      })
      .catch((apiError) => {
        console.error("Could not load vendor:", apiError);
        setError("Could not load vendor details. Check that the server is running.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!vendor) return;

    const favoriteIds = JSON.parse(
      localStorage.getItem("wedplan-favorites") || "[]"
    );

    setIsFavorite(favoriteIds.includes(String(vendor.id)));
  }, [vendor]);

  const toggleFavorite = () => {
    const favoriteIds = JSON.parse(
      localStorage.getItem("wedplan-favorites") || "[]"
    );
    const vendorId = String(vendor.id);

    const updatedFavorites = isFavorite
      ? favoriteIds.filter((favoriteId) => favoriteId !== vendorId)
      : [...favoriteIds, vendorId];

    localStorage.setItem(
      "wedplan-favorites",
      JSON.stringify(updatedFavorites)
    );

    setIsFavorite(!isFavorite);
  };

  const sendRequest = async (event) => {
    event.preventDefault();
    setNotice("");

    try {
      await addBookingAPI({
        vendorId: vendor.id,
        vendorName: vendor.name,
        date: eventDate,
        message,
        status: "Pending",
      });

      setNotice("Booking request sent!");
      setEventDate("");
      setMessage("");
    } catch (apiError) {
      console.error(apiError);
      setNotice("Could not send request. Check that the server is running.");
    }
  };

  const vendorImage =
    vendor?.image ||
    vendor?.imageUrl ||
    vendor?.photo ||
    fallbackImage;

  const galleryImages =
    Array.isArray(vendor?.gallery) && vendor.gallery.length > 0
      ? vendor.gallery
      : Array.isArray(vendor?.images) && vendor.images.length > 0
        ? vendor.images
        : sampleGallery;

  const packages = Array.isArray(vendor?.packages)
    ? vendor.packages
    : [];

  const reviews = Array.isArray(vendor?.reviews)
    ? vendor.reviews
    : [];

  if (loading) {
    return (
      <DashboardLayout>
        <div className="alert alert-light border">Loading vendor details...</div>
      </DashboardLayout>
    );
  }

  if (error || !vendor) {
    return (
      <DashboardLayout>
        <div className="py-4">
          <Link to="/vendors" className="btn btn-outline-dark mb-4">
            <FaArrowLeft className="me-2" />
            Back to vendors
          </Link>

          <div className="alert alert-warning">
            {error || "Vendor not found."}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const vendorName = vendor.name || vendor.businessName || "Wedding Vendor";
  const vendorPrice = Number(
    vendor.price || vendor.startingPrice || vendor.startingFrom || 0
  );

  return (
    <DashboardLayout>
      <div className="container-fluid py-3">
        <Link to="/vendors" className="btn btn-link text-dark text-decoration-none px-0 mb-3">
          <FaArrowLeft className="me-2" />
          Back to vendors
        </Link>

        <div className="card border-0 shadow-sm overflow-hidden">
          <div className="ratio ratio-21x9">
            <img
              src={vendorImage}
              alt={vendorName}
              className="w-100 h-100 object-fit-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = fallbackImage;
              }}
            />
          </div>

          <div className="card-body p-4 p-lg-5">
            <div className="d-flex flex-wrap justify-content-between gap-4">
              <div>
                <h1 className="h2 fw-bold mb-2">{vendorName}</h1>

                <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                  <span className="text-warning">
                    <FaStar className="me-1" />
                    {vendor.rating || "New"}
                    {vendor.reviewCount
                      ? ` (${vendor.reviewCount} reviews)`
                      : ""}
                  </span>

                  <span className="text-secondary">
                    <FaMapMarkerAlt className="me-1 text-danger" />
                    {vendor.location || "Location not listed"}
                  </span>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <span className="badge rounded-pill text-bg-light">
                    {vendor.category || "Wedding service"}
                  </span>
                  <span className="badge rounded-pill text-bg-light">
                    Wedding
                  </span>
                  <span className="badge rounded-pill text-bg-light">
                    Pre-wedding
                  </span>
                </div>

                <p className="mt-3 mb-0">
                  Starting from{" "}
                  <strong>₹{vendorPrice.toLocaleString("en-IN")}</strong>
                </p>
              </div>

              <div className="d-flex flex-wrap align-items-start gap-2">
                <button
                  type="button"
                  className={`btn ${
                    isFavorite ? "btn-danger" : "btn-outline-danger"
                  }`}
                  onClick={toggleFavorite}
                >
                  <FaHeart className="me-2" />
                  {isFavorite ? "Favorited" : "Favorite"}
                </button>

                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => setShowBookingForm(!showBookingForm)}
                >
                  Send Booking Request
                </button>
              </div>
            </div>

            {showBookingForm && (
              <form
                className="card card-body bg-light mt-4"
                onSubmit={sendRequest}
              >
                <h2 className="h5 fw-bold">Send a booking request</h2>

                <label className="form-label">Event date</label>
                <input
                  className="form-control mb-3"
                  type="date"
                  required
                  value={eventDate}
                  onChange={(event) => setEventDate(event.target.value)}
                />

                <label className="form-label">Message</label>
                <textarea
                  className="form-control mb-3"
                  rows="3"
                  placeholder="Tell the vendor about your wedding plans"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />

                <div>
                  <button type="submit" className="btn btn-dark">
                    Send request
                  </button>
                </div>

                {notice && (
                  <p className="small mt-3 mb-0" role="status">
                    {notice}
                  </p>
                )}
              </form>
            )}

            <ul className="nav nav-underline gap-4 mt-5 mb-4">
              {["About", "Packages", "Reviews", "Gallery"].map((tab) => (
                <li className="nav-item" key={tab}>
                  <button
                    type="button"
                    className={`nav-link ${
                      activeTab === tab ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                </li>
              ))}
            </ul>

            {activeTab === "About" && (
              <section>
                <h2 className="h5 fw-bold">About this vendor</h2>
                <p className="text-secondary">
                  {vendor.description ||
                    "Contact this vendor to learn more about their services for your wedding day."}
                </p>

                <h3 className="h6 fw-bold mt-4 mb-3">Gallery preview</h3>
                <div className="row g-3">
                  {galleryImages.slice(0, 3).map((image, index) => (
                    <div className="col-md-4" key={`${image}-${index}`}>
                      <div className="ratio ratio-4x3">
                        <img
                          src={typeof image === "string" ? image : image.url}
                          alt={`${vendorName} wedding work ${index + 1}`}
                          className="w-100 h-100 object-fit-cover rounded"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = fallbackImage;
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "Packages" && (
              <section>
                <h2 className="h5 fw-bold mb-3">Packages</h2>

                {packages.length === 0 ? (
                  <p className="text-secondary">
                    Package information is not available yet. Send a booking
                    request to ask the vendor for details.
                  </p>
                ) : (
                  <div className="row g-3">
                    {packages.map((item, index) => {
                      const packageName =
                        typeof item === "string"
                          ? item
                          : item.name || `Package ${index + 1}`;
                      const packagePrice =
                        typeof item === "object" ? item.price : null;

                      return (
                        <div className="col-md-6" key={`${packageName}-${index}`}>
                          <div className="border rounded p-3 h-100">
                            <h3 className="h6 fw-bold">{packageName}</h3>
                            {packagePrice && (
                              <p className="mb-0">
                                Starting from ₹
                                {Number(packagePrice).toLocaleString("en-IN")}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {activeTab === "Reviews" && (
              <section>
                <h2 className="h5 fw-bold mb-3">Reviews</h2>

                {reviews.length === 0 ? (
                  <p className="text-secondary">
                    No written reviews are available yet.
                    {vendor.rating
                      ? ` Current rating: ${vendor.rating} out of 5.`
                      : ""}
                  </p>
                ) : (
                  <div className="list-group">
                    {reviews.map((review, index) => (
                      <div className="list-group-item" key={index}>
                        <div className="d-flex justify-content-between">
                          <strong>{review.name || "Customer"}</strong>
                          <span className="text-warning">
                            <FaStar className="me-1" />
                            {review.rating || vendor.rating || "—"}
                          </span>
                        </div>
                        <p className="text-secondary mb-0 mt-2">
                          {review.comment || review.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "Gallery" && (
              <section>
                <h2 className="h5 fw-bold mb-3">Wedding gallery</h2>
                <div className="row g-3">
                  {galleryImages.map((image, index) => (
                    <div className="col-sm-6 col-lg-4" key={`${image}-${index}`}>
                      <div className="ratio ratio-4x3">
                        <img
                          src={typeof image === "string" ? image : image.url}
                          alt={`${vendorName} gallery image ${index + 1}`}
                          className="w-100 h-100 object-fit-cover rounded"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = fallbackImage;
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default VendorDetails;