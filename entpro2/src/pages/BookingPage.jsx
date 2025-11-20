import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

function BookingPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookingData = {
      name,
      phone,
      email,
      vehicleType,
      service,
      date,
      time,
    };

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          window.location.href = "/";
        }, 1500);
      } else {
        alert("Failed: " + data.message);
      }
    } catch (err) {
      alert("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b 
      from-[#eef0ee] to-[#dfe4df] 
      dark:from-[#0d1412] dark:to-[#0a100e]
      text-[#1b2b1f] dark:text-[#e9eee8]
      flex justify-center items-center py-16 transition-all duration-300"
    >
      {success && (
        <div className="fixed top-5 right-5 bg-greenish text-white px-6 py-3 rounded-xl shadow-lg animate-fadeIn">
          Booking Successful! Redirecting...
        </div>
      )}

      <div className="relative w-full max-w-lg 
        bg-white/70 dark:bg-white/5 
        backdrop-blur-xl shadow-xl rounded-3xl 
        p-10 border border-white/40 dark:border-white/10 
        transition-all duration-300"
      >

        <Link to="/" className="absolute top-6 left-6 text-greenish hover:underline">
          ← Back
        </Link>

        <h2 className="text-4xl font-semibold text-center mb-3 tracking-wide">
          Book a <span className="text-greenish font-bold">Service</span>
        </h2>

        <div className="h-[2px] w-14 bg-greenish mx-auto rounded-full mb-6"></div>

        <p className="text-center text-gray-600 dark:text-gray-300 mb-10 text-sm tracking-wide">
          Choose your service, pick a schedule that works for you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 rounded-xl border border-gray-300 
            bg-white dark:bg-[#141c18] 
            text-gray-800 dark:text-gray-200
            shadow-sm focus:ring-2 focus:ring-greenish"
          />

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-5 py-3 rounded-xl border border-gray-300 
            bg-white dark:bg-[#141c18] 
            text-gray-800 dark:text-gray-200
            shadow-sm focus:ring-2 focus:ring-greenish"
          />

          {/* Phone */}
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-5 py-3 rounded-xl border border-gray-300
            bg-white dark:bg-[#141c18]
            text-gray-800 dark:text-gray-200
            shadow-sm focus:ring-2 focus:ring-greenish"
          />

          {/* Vehicle Type */}
          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="w-full px-5 py-3 rounded-xl border border-gray-300 
            bg-white dark:bg-[#141c18]
            text-gray-800 dark:text-gray-200 shadow-sm focus:ring-2 focus:ring-greenish"
          >
            <option value="">Select Vehicle Type</option>
            <option value="Bike">Bike</option>
            <option value="Car">Car</option>
            <option value="Truck">Truck</option>
          </select>

          {/* Service */}
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-5 py-3 rounded-xl border border-gray-300 
            bg-white dark:bg-[#141c18]
            text-gray-800 dark:text-gray-200 shadow-sm focus:ring-2 focus:ring-greenish"
          >
            <option value="">Select Service</option>
            <option value="Full Service">Full Service</option>
            <option value="Oil Change">Oil Change</option>
            <option value="Brake Check">Brake Check</option>
          </select>

          {/* Date */}
          <div className="relative">
            <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 
            text-gray-500 dark:text-gray-300 text-lg" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-12 pr-5 py-3 rounded-xl border border-gray-300 
              bg-white dark:bg-[#141c18] 
              text-gray-800 dark:text-gray-200 
              shadow-sm focus:ring-2 focus:ring-greenish"
            />
          </div>

          {/* Time */}
          <div className="relative">
            <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 
            text-gray-500 dark:text-gray-300 text-lg" />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full pl-12 pr-5 py-3 rounded-xl border border-gray-300 
              bg-white dark:bg-[#141c18]
              text-gray-800 dark:text-gray-200
              shadow-sm focus:ring-2 focus:ring-greenish"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-greenish hover:bg-[#3f5644] 
            transition-all duration-200 text-white py-3 rounded-xl 
            font-medium shadow-lg active:scale-95"
          >
            Submit Booking
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookingPage;