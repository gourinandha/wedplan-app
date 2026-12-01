import { useEffect, useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';

import DashboardLayout from '../components/DashboardLayout';
import {
  getGuestsAPI,
  addGuestAPI,
  deleteGuestAPI
} from '../services/allAPI';

function Guests() {
  const [guests, setGuests] = useState([]);
  const [name, setName] = useState('');
  const [side, setSide] = useState('Bride');
  const [rsvp, setRsvp] = useState('Pending');
  const [error, setError] = useState('');

  useEffect(() => {
    getGuestsAPI()
      .then(setGuests)
      .catch((apiError) => {
        console.error(apiError);
        setError('Could not load guests. Check that the server is running.');
      });
  }, []);

  const addGuest = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const newGuest = await addGuestAPI({
        name,
        side,
        rsvp,
        phone: ''
      });

      setGuests([...guests, newGuest]);
      setName('');
      setRsvp('Pending');
    } catch (apiError) {
      console.error(apiError);
      setError('Could not add guest. Check that the server is running.');
    }
  };

  const removeGuest = async (guestId) => {
    try {
      await deleteGuestAPI(guestId);
      setGuests(guests.filter((guest) => guest.id !== guestId));
    } catch (apiError) {
      console.error(apiError);
      setError('Could not remove guest.');
    }
  };

  const confirmed = guests.filter((guest) => guest.rsvp === 'Yes').length;
  const pending = guests.filter((guest) => guest.rsvp === 'Pending').length;
  const declined = guests.filter((guest) => guest.rsvp === 'No').length;

  return (
    <DashboardLayout>
      <h1 className="h3 fw-bold">Guest list</h1>
      <p className="text-secondary">
        Add your guests and keep track of their RSVP.
      </p>

      {error && <div className="alert alert-warning">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3">
            <span className="text-secondary">Total guests</span>
            <strong className="h3">{guests.length}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3">
            <span className="text-secondary">Confirmed</span>
            <strong className="h3 text-success">{confirmed}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3">
            <span className="text-secondary">Pending</span>
            <strong className="h3 text-warning">{pending}</strong>
          </div>
        </div>

        <div className="col-6 col-lg-3">
          <div className="card shadow-sm p-3">
            <span className="text-secondary">Declined</span>
            <strong className="h3 text-danger">{declined}</strong>
          </div>
        </div>
      </div>

      <form className="card shadow-sm p-3 mb-4" onSubmit={addGuest}>
        <div className="row g-2">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Guest name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="col-md-2">
            <select
              className="form-select"
              value={side}
              onChange={(event) => setSide(event.target.value)}
            >
              <option>Bride</option>
              <option>Groom</option>
              <option>Both</option>
            </select>
          </div>

          <div className="col-md-2">
            <select
              className="form-select"
              value={rsvp}
              onChange={(event) => setRsvp(event.target.value)}
            >
              <option>Pending</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>

          <div className="col-md-2">
            <button className="btn btn-dark w-100">
              <FaPlus className="me-2" />
              Add guest
            </button>
          </div>
        </div>
      </form>

      <div className="card shadow-sm p-3">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Side</th>
                <th>RSVP</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id}>
                  <td>{guest.name}</td>
                  <td>{guest.side}</td>
                  <td>
                    <span
                      className={`badge ${
                        guest.rsvp === 'Yes'
                          ? 'text-bg-dark'
                          : guest.rsvp === 'No'
                            ? 'text-bg-danger'
                            : 'text-bg-warning'
                      }`}
                    >
                      {guest.rsvp}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm text-danger"
                      onClick={() => removeGuest(guest.id)}
                      aria-label={`Remove ${guest.name}`}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}

              {guests.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-secondary py-4">
                    No guests have been added yet.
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

export default Guests;