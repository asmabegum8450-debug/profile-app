import { useState } from 'react';

function UserProfile() {
  const [userProfile, setUserProfile] = useState({
    name: 'Mohd Ramzan',
    email: 'mohd.ramzan@example.com',
    address: {
      street: '123 Main Street',
      city: 'San Jose',
      country: 'United States'
    }
  });

  const [street, setStreet] = useState(userProfile.address.street);
  const [city, setCity] = useState(userProfile.address.city);
  const [country, setCountry] = useState(userProfile.address.country);
  const [message, setMessage] = useState('');

  function updateAddress(newStreet, newCity, newCountry) {
    const trimmedStreet = newStreet.trim();
    const trimmedCity = newCity.trim();
    const trimmedCountry = newCountry.trim();

    if (!trimmedStreet || !trimmedCity || !trimmedCountry) {
      setMessage('Please fill in street, city, and country before updating.');
      return;
    }

    setUserProfile((previousProfile) => ({
      ...previousProfile,
      address: {
        ...previousProfile.address,
        street: trimmedStreet,
        city: trimmedCity,
        country: trimmedCountry
      }
    }));

    setMessage('Address updated successfully using immutable nested state updates.');
  }

  function handleSubmit(event) {
    event.preventDefault();
    updateAddress(street, city, country);
  }

  function resetForm() {
    setStreet(userProfile.address.street);
    setCity(userProfile.address.city);
    setCountry(userProfile.address.country);
    setMessage('Form reset to the current saved profile address.');
  }

  return (
    <section className="profile-card">
      <div className="header">
        <p className="eyebrow">React State Assignment</p>
        <h1>User Profile Manager</h1>
        <p>
          Update nested address fields while keeping the rest of the profile unchanged.
        </p>
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>
          Street
          <input
            type="text"
            value={street}
            onChange={(event) => setStreet(event.target.value)}
            placeholder="Enter street"
          />
        </label>

        <label>
          City
          <input
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Enter city"
          />
        </label>

        <label>
          Country
          <input
            type="text"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            placeholder="Enter country"
          />
        </label>

        <div className="button-row">
          <button type="submit">Update Address</button>
          <button type="button" className="secondary" onClick={resetForm}>
            Reset Form
          </button>
        </div>
      </form>

      {message && <p className="message">{message}</p>}

      <div className="display-panel">
        <h2>Current User Profile</h2>
        <div className="profile-grid">
          <span>Name:</span>
          <strong>{userProfile.name}</strong>

          <span>Email:</span>
          <strong>{userProfile.email}</strong>

          <span>Street:</span>
          <strong>{userProfile.address.street}</strong>

          <span>City:</span>
          <strong>{userProfile.address.city}</strong>

          <span>Country:</span>
          <strong>{userProfile.address.country}</strong>
        </div>
      </div>
    </section>
  );
}

export default UserProfile;
