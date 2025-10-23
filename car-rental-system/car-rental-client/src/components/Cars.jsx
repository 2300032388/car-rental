import { useState } from 'react';

const Cars = () => {
  const [filter, setFilter] = useState('all');
  const [selectedCar, setSelectedCar] = useState(null);

  const carsData = {
    Sports: [
      { id: 1, name: 'Porsche 911 Turbo', type: 'Sports', price: '₹12,450/day', availability: 'Yes', features: '500 HP, 0-60 in 2.9s', img: 'https://imgs.search.brave.com/wkeoxNhprD-BBuh0Kp_-g4IpqDSvSxsCoIpqvFYyCWc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy8yMDI1/LXBvcnNjaGUtOTEx/LWNhcnJlcmEtZ3Rz/LTEwMS02NjhkNDQ0/YzgzODU5LmpwZz9j/cm9wPTAuNjE2eHc6/MC41MTh4aDswLjE1/OXh3LDAuMzA0eGgm/cmVzaXplPTEyMDA6/Kg' },
      { id: 2, name: 'Lamborghini Aventador', type: 'Sports', price: '₹24,900/day', availability: 'Yes', features: '770 HP, AWD', img: 'https://imgs.search.brave.com/iCxgvQf4fmenzpAhsHyaGuvjJm8Px7XEbOb43dfqpT0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAzLzEyLzkyLzQ4/LzM2MF9GXzMxMjky/NDgzNF9DaEpuUkRn/MmVteGx0aGY3YmM0/YkdTYUptSWhIQlBT/RC5qcGc' },
      { id: 3, name: 'Ferrari 488 GT8', type: 'Sports', price: '₹20,750/day', availability: 'No', features: '660 HP, 3.0s 0-60', img: 'https://imgs.search.brave.com/dT3iSJpfZswYjd0Ukb3aJKGe7bP2WDWRQfkqIb0NMuM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/YXV0b2JpbGQuZXMv/c2l0ZXMvbmF2aS5h/eGVsc3ByaW5nZXIu/ZXMvcHVibGljL2Jk/Yy9kYy9mb3Rvcy9G/ZXJyYXJpXzgxMl9H/VFNfMDEuanBnP3Rm/PTM4NDB4' },
      { id: 4, name: 'McLaren 720S', type: 'Sports', price: '₹22,300/day', availability: 'Yes', features: '710 HP, 2.8s 0-60', img: 'https://imgs.search.brave.com/adeFRPbLLYZP6uVnS8ktJFGX0CrOQc_N19vo39rbb5E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3VwZXJjYXJzLm5l/dC9ibG9nL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIwLzA3L21j/bGFyZW4tZ3QtNGst/aHlwZXJjYXJzLTIw/MjAtY2Fycy1zdXBl/cmNhcnMtOTAweDkw/MC5qcGc' },
      { id: 5, name: 'Chevrolet Corvette Z06', type: 'Sports', price: '₹16,600/day', availability: 'Yes', features: '670 HP, 2.6s 0-60', img: 'https://imgs.search.brave.com/DPzdM7ooGuoFnVgbGyE6AMSpXXGsbUzghJ7suLJV9CU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y29ydmV0dGVmb3J1/bS5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjQvMTIvQzct/Q29ydmV0dGUtWjA2/LVJldmlldy1hbmQt/VHJhY2stVGVzdC0w/MDEucG5n' },
    ],
    SUV: [
      { id: 6, name: 'Toyota Land Cruiser', type: 'SUV', price: '₹9,960/day', availability: 'Yes', features: '4WD, 8 seats', img: 'https://imgs.search.brave.com/sSBhN3oisT2UWrPJ9goaDeJ2HIfSvD0ynwu3tEGNoss/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9l/L2U3L1RveW90YV9M/QU5EX0NSVUlTRVJf/U2VfYXRfSmFwYW5f/TW9iaWxpdHlfU2hv/d18yMDIzLmpwZw' },
      { id: 7, name: 'Jeep Wrangler', type: 'SUV', price: '₹9,130/day', availability: 'Yes', features: 'Off-road capable', img: 'https://imgs.search.brave.com/rodFZJXMbNsHmMi-wU2PhWalf2xNBMxYjRHt8zJCtfU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDU5/NDQ1MTg5L3Bob3Rv/L2plZXAtd3Jhbmds/ZXIuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPVEzM2NZLXEz/ZXZKVmZQWDcxWlZD/bWFOSDAyUTZyVkl1/dGMtbjRidnFqeHM9' },
      { id: 8, name: 'Range Rover Sport', type: 'SUV', price: '₹12,450/day', availability: 'No', features: 'Luxury, 400 HP', img: 'https://imgs.search.brave.com/IBXVga9dv2bVZdFZeOMKnhwv52_hownOmzYunwEglhk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9qbHIu/c2NlbmU3LmNvbS9p/cy9pbWFnZS9qbHIv/TDQ2MTI0R0xfMzAz/MTAxNDYwXzAyMF9T/Vl9DUk9QXzAwMQ' },
      { id: 9, name: 'Ford Bronco', type: 'SUV', price: '₹8,300/day', availability: 'Yes', features: 'Off-road, 310 HP', img: 'https://imgs.search.brave.com/pOKxwDjcKDXht37UK2EAwWq0uYUpPmH7Y8iEdUciDh8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTc2/MzM3OTYyNC9waG90/by9mb3JkLWJyb25j/by1vbi1hLXJvYWQu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PTVoWEpBZC05NU1L/bE5KYmIyVDhUOU1O/cWhFanRIeVdkZk1t/TnlaSW5wX009' },
    ],
    Sedan: [
      { id: 10, name: 'Honda Accord', type: 'Sedan', price: '₹6,640/day', availability: 'No', features: 'Hybrid, 40 MPG', img: 'https://imgs.search.brave.com/Ci1jdvvrkiGpM1sUmPNVg2AOpZmGweHDBvl_IEATnCs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZGNz/c2wuaWJzcnYubmV0/L2F1dG9kYXRhL2lt/YWdlcy8_aW1nPVVT/QzkwSE9DMDExQzAx/MzI2LmpwZyZ3aWR0/aD01MzY' },
      { id: 11, name: 'BMW 5 Series', type: 'Sedan', price: '₹7,470/day', availability: 'Yes', features: 'Luxury interior', img: 'https://imgs.search.brave.com/aLQGNbo-Q6Eykeqozy4HePm4CFHkkrkYYuUXEcBnHro/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDU4/MjQzMDQzL3Bob3Rv/L2Jtdy01LXNlcmll/cy5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9MkpEV1RUenJ4/QUFBd0ZoUnZiU1Jl/NnlVbXBkSmYxZkQ1/Z3lScDBObDR5RT0' },
      { id: 12, name: 'Mercedes-Benz E-Class', type: 'Sedan', price: '₹8,300/day', availability: 'Yes', features: 'Premium comfort', img: 'https://imgs.search.brave.com/DDonrJoRHfk3_6I25lWsK7DSIYx3-C6GhEWVK74dXv4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly92ZXhn/YXRld2F5LmZhc3Rs/eS5jYXJ2YW5hLmlv/LzIwMDM1ODY5Nzkv/c3RhbmRhcmRpemVk/SGVyby5qcGc_d2lk/dGg9NTAw' },
      { id: 13, name: 'Audi A6', type: 'Sedan', price: '₹7,885/day', availability: 'Yes', features: 'Tech-focused', img: 'https://imgs.search.brave.com/dwjK8wV_FQItOdB8YevAT3wdBrfXo0SiIxbyqDWufws/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvOTkz/MTAxNDg0L3Bob3Rv/L2F1ZGktYTYtb24t/dGhlLXJvYWQuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPXU4/WDJlOFZIbDA0S2tJ/Y2pHX1ZzdmtJbm91/M1BiYnh0ZFNCNENN/R3dmVzQ9' },
      { id: 14, name: 'Toyota Camry', type: 'Sedan', price: '₹6,225/day', availability: 'Yes', features: 'Reliable, 38 MPG', img: 'https://imgs.search.brave.com/tlH8TsU1UMt8pvK48uVD-jvu5q9VBDVCVVM4mg5AW0g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy8yMDI1/LXRveW90YS1jYW1y/eS14c2UtYXdkLTEy/My02Njk5M2NjOTRj/YzQwLmpwZz9jcm9w/PTAuNTgweHc6MC40/ODl4aDswLjEzN3h3/LDAuMzk3eGgmcmVz/aXplPTEyMDA6Kg' },
    ],
  };

  const filteredCars = filter === 'all' ? Object.values(carsData).flat() : carsData[filter] || [];

  return (
    <>
      <style>{`
        .cars {
          padding: 40px 20px;
          background-color: #121212;
          color: #fff;
          min-height: 100vh;
          font-family: 'Segoe UI', sans-serif;
        }

        .cars h2 {
          text-align: center;
          font-size: 36px;
          margin-bottom: 30px;
          color: red;
        }

        .filter-section {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin-bottom: 30px;
        }

        .filter-section select {
          padding: 8px 12px;
          border-radius: 6px;
          border: 1px solid red;
          background-color: #1e1e1e;
          color: white;
        }

        .car-section {
          margin-bottom: 40px;
        }

        .category-title {
          color: #f54242;
          font-size: 24px;
          margin-bottom: 10px;
          padding-left: 10px;
        }

        .cars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }

        .car-card {
          background-color: #1e1e1e;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 0 15px rgba(255, 0, 0, 0.3);
          transition: transform 0.2s ease-in-out;
        }

        .car-card:hover {
          transform: scale(1.02);
        }

        .car-card img {
          width: 100%;
          height: 160px;
          object-fit: cover;
        }

        .car-card h3 {
          color: #ff3b3b;
          font-size: 20px;
          margin: 10px;
        }

        .car-card .price {
          margin: 0 10px;
          font-weight: bold;
          color: #f0f0f0;
        }

        .availability {
          margin: 0 10px 10px;
          font-weight: bold;
        }

        .available {
          color: #4caf50;
        }

        .unavailable {
          color: #f44336;
        }

        .details-button {
          margin: 10px;
          padding: 6px 12px;
          border: none;
          background-color: #ff3b3b;
          color: white;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }

        .details-overlay {
          margin: 10px;
          background-color: #2a2a2a;
          padding: 10px;
          border-radius: 8px;
        }

        .book-button {
          margin-top: 10px;
          padding: 6px 12px;
          background-color: #1e90ff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
        }
      `}</style>

      <div id="cars" className="cars">
        <h2>Our Cars</h2>
        <div className="filter-section">
          <label htmlFor="car-filter">Filter by Type: </label>
          <select id="car-filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="Sports">Sports</option>
            <option value="SUV">SUV</option>
            <option value="Sedan">Sedan</option>
          </select>
        </div>
        {filter === 'all' ? (
          Object.keys(carsData).map((category) => (
            <div key={category} className="car-section">
              <h3 className="category-title">{category} Cars</h3>
              <div className="cars-grid">
                {carsData[category].map((car) => (
                  <div key={car.id} className="car-card">
                    <img src={car.img} alt={car.name} />
                    <h3>{car.name}</h3>
                    <p className="price">{car.price}</p>
                    <p className={`availability ${car.availability === 'Yes' ? 'available' : 'unavailable'}`}>
                      Availability: {car.availability}
                    </p>
                    <button
                      className="details-button"
                      onClick={() => setSelectedCar(car.id === selectedCar ? null : car.id)}
                    >
                      {selectedCar === car.id ? 'Hide Details' : 'View Details'}
                    </button>
                    {selectedCar === car.id && (
                      <div className="details-overlay">
                        <p><strong>Features:</strong> {car.features}</p>
                        <button
                          className="book-button"
                          onClick={() => alert(`Please go to the Register section to book the ${car.name}`)}
                        >
                          Book Now
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="cars-grid">
            {filteredCars.map((car) => (
              <div key={car.id} className="car-card">
                <img src={car.img} alt={car.name} />
                <h3>{car.name}</h3>
                <p className="price">{car.price}</p>
                <p className={`availability ${car.availability === 'Yes' ? 'available' : 'unavailable'}`}>
                  Availability: {car.availability}
                </p>
                <button
                  className="details-button"
                  onClick={() => setSelectedCar(car.id === selectedCar ? null : car.id)}
                >
                  {selectedCar === car.id ? 'Hide Details' : 'View Details'}
                </button>
                {selectedCar === car.id && (
                  <div className="details-overlay">
                    <p><strong>Features:</strong> {car.features}</p>
                    <button
                      className="book-button"
                      onClick={() => alert(`Please go to the Register section to book the ${car.name}`)}
                    >
                      Book Now
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Cars;
