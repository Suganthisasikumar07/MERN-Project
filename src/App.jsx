import { useState } from "react";
import "./App.css";

const movies = [
  { id: 1, name: "Leo", price: 150 },
  { id: 2, name: "Jailer", price: 140 },
  { id: 3, name: "Vikram", price: 160 },
  { id: 4, name: "Master", price: 150 },
  { id: 5, name: "Beast", price: 140 },
  { id: 6, name: "Thunivu", price: 130 },
  { id: 7, name: "Ponniyin Selvan", price: 180 },
  { id: 8, name: "Doctor", price: 140 },
  { id: 9, name: "Don", price: 130 },
  { id: 10, name: "Kaithi", price: 150 },
];

const showTimes = ["10:00 AM", "2:00 PM", "6:00 PM", "9:00 PM"];

function App() {
  const [movieId, setMovieId] = useState(1);
  const [showTime, setShowTime] = useState(showTimes[0]);
  const [seats, setSeats] = useState(0);
  const [receipt, setReceipt] = useState(null);

  const selectedMovie = movies.find((movie) => movie.id === Number(movieId));
  const totalPrice = selectedMovie.price * seats;

  function bookTickets(event) {
    event.preventDefault();

    setReceipt({
      movie: selectedMovie.name,
      showTime,
      seats,
      totalPrice,
      bookingId: `BK${Date.now().toString().slice(-6)}`,
    });
  }

  return (
    <main className="booking-app">
      <h1 className="app-title">Movie Ticket Booking</h1>

      <form className="booking-form" onSubmit={bookTickets}>
        <label className="form-label" htmlFor="movie">
          Choose a movie
        </label>
        <select
          className="form-control"
          id="movie"
          value={movieId}
          onChange={(event) => setMovieId(event.target.value)}
        >
          {movies.map((movie) => (
            <option key={movie.id} value={movie.id}>
              {movie.name} — ₹{movie.price}
            </option>
          ))}
        </select>

        <label className="form-label" htmlFor="show-time">
          Show timing
        </label>
        <select
          className="form-control"
          id="show-time"
          value={showTime}
          onChange={(event) => setShowTime(event.target.value)}
        >
          {showTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>

        <label className="form-label" htmlFor="seats">
          Number of seats
        </label>
        <input
          className="form-control"
          id="seats"
          type="number"
          min="1"
          max="10"
          value={seats}
          onChange={(event) =>
            setSeats(Math.max( Number(event.target.value)))
          }
        />

        <p className="total-price">Total: ₹{totalPrice}</p>

        <button className="book-button" type="submit">
          Book Tickets
        </button>
      </form>

      {receipt && (
        <section className="receipt">
          <h2 className="receipt-title">Booking Confirmed!</h2>
          <p>Booking ID: {receipt.bookingId}</p>
          <p>Movie: {receipt.movie}</p>
          <p>Show time: {receipt.showTime}</p>
          <p>Seats: {receipt.seats}</p>
          <p className="receipt-total">Total paid: ₹{receipt.totalPrice}</p>
        </section>
      )}
    </main>
  );
}

export default App;