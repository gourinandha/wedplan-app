import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCamera,
  FaSpa,
  FaBuilding,
  FaUtensils,
  FaHeart,
  FaMusic,
  FaSearch,
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight
} from 'react-icons/fa';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { getVendorsAPI } from '../services/allAPI';

function Home() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    getVendorsAPI()
      .then(setVendors)
      .catch((error) => console.error('Could not load vendors:', error));
  }, []);

  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch = `${vendor.name} ${vendor.category} ${vendor.location}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = !category || vendor.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    ['Photography', <FaCamera />],
    ['Makeup', <FaSpa />],
    ['Venue', <FaBuilding />],
    ['Catering', <FaUtensils />],
    ['Decoration', <FaHeart />],
    ['Music', <FaMusic />]
  ];

  return (
    <>
      <Header />

      <main>
        <section className="bg-dark text-white">
          <div className="container py-4">
            <div className="row align-items-center g-4">
              <div className="col-lg-5 py-4">
                <p className="small fw-bold text-uppercase">
                  Plan your day, your way
                </p>

                <h1 className="display-5">
                  Your wedding.<br />
                  Your way.<br />
                  One beautiful plan.
                </h1>

                <p className="fs-5">
                  Find trusted vendors, manage your budget, and keep your
                  wedding plans together.
                </p>

                <a href="#vendors" className="btn btn-light text-warning">
                  Explore vendors <FaArrowRight className="ms-2" />
                </a>
              </div>

              <div className="col-lg-7">
                <img
                  src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85"
                  alt="Couple celebrating their wedding"
                  className="img-fluid rounded"
                />
              </div>
            </div>

            <div className="row g-2 bg-white rounded p-2 mt-4">
              <div className="col-md">
                <div className="input-group">
                  <span className="input-group-text bg-white border-0">
                    <FaSearch />
                  </span>
                  <input
                    className="form-control border-0"
                    placeholder="Search vendors"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
              </div>

              <div className="col-md">
                <div className="input-group">
                  <span className="input-group-text bg-white border-0">
                    <FaMapMarkerAlt />
                  </span>
                  <select className="form-select border-0">
                    <option>Kochi</option>
                    <option>All locations</option>
                  </select>
                </div>
              </div>

              <div className="col-md">
                <select
                  className="form-select border-0"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option value="">All categories</option>
                  {categories.map(([name]) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-auto">
                <a href="#vendors" className="btn btn-dark w-100">
                  <FaSearch />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-4">
          <h2 className="h4 fw-bold mb-3">Popular categories</h2>

          <div className="row g-3 text-center">
            {categories.map(([name, icon]) => (
              <div className="col-4 col-md-2" key={name}>
                <button
                  className="btn border-0 text-dark"
                  onClick={() => {
                    setCategory(name);
                    document
                      .getElementById('vendors')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="d-flex rounded-circle bg-danger-subtle text-danger fs-4 align-items-center justify-content-center mx-auto mb-2">
                    {icon}
                  </span>
                  <small>{name}</small>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="vendors" className="container py-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h2 className="h4 fw-bold mb-1">Featured vendors</h2>
              <p className="text-secondary mb-0">
                Find trusted people for your special day.
              </p>
            </div>

            <Link to="/vendors">View all →</Link>
          </div>

          {filteredVendors.length === 0 ? (
            <p>No vendors found. Check that the server is running.</p>
          ) : (
            <div className="row g-4">
              {filteredVendors.slice(0, 4).map((vendor) => (
                <div className="col-sm-6 col-lg-3" key={vendor.id}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={vendor.image}
                      className="card-img-top img-fluid"
                      alt={vendor.name}
                    />

                    <div className="card-body">
                      <span className="badge text-bg-light">
                        {vendor.category}
                      </span>

                      <h3 className="h6 fw-bold mt-2">
                        {vendor.name}
                      </h3>

                      <p className="small text-secondary">
                        <FaMapMarkerAlt /> {vendor.location}
                        <span className="ms-2 text-warning">
                          <FaStar /> {vendor.rating}
                        </span>
                      </p>

                      <p className="fw-semibold">
                        Starting from ₹{Number(vendor.price).toLocaleString('en-IN')}
                      </p>

                      <Link
                        className="btn btn-outline-dark btn-sm w-100"
                        to={`/vendors/${vendor.id}`}
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section id="how" className="container py-4">
          <div className="bg-light rounded p-4">
            <h2 className="h4 fw-bold text-center">How it works</h2>

            <div className="row text-center mt-4">
              <div className="col-md-4">
                <h3 className="h6">1. Create your profile</h3>
                <p>Set your wedding date and budget.</p>
              </div>

              <div className="col-md-4">
                <h3 className="h6">2. Find trusted vendors</h3>
                <p>Explore vendors for your celebration.</p>
              </div>

              <div className="col-md-4">
                <h3 className="h6">3. Manage everything</h3>
                <p>Keep tasks, guests, and bookings together.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-4 text-center">
          <div className="bg-danger-subtle rounded p-4">
            <h2 className="h4 fw-bold">
              Let’s make your dream wedding come true!
            </h2>
            <Link className="btn btn-dark" to="/register">
              Get started
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;