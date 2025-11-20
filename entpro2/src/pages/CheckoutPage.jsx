import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage({ cart = [], setCart }) {
  const navigate = useNavigate();

  const SLOTS = ["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [date, setDate] = useState(""); // this will be YYYY-MM-DD
  const [timeSlot, setTimeSlot] = useState(SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = useMemo(
    () => cart.reduce((sum, it) => sum + (Number(it.price) || 0), 0),
    [cart]
  );

 
 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !phone || !email || !date || !timeSlot) {
      return setError("Please fill all required fields.");
    }

    if (!cart.length) return setError("Your cart is empty.");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/bookings/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          vehicleType,
          vehicleNumber,
          date: date, // backend expects YYYY-MM-DD
          timeSlot,
          cartItems: cart,
          totalPrice: total,
          notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Booking failed");
        setLoading(false);
        return;
      }

      setCart([]);
      localStorage.removeItem("savedCart");

      navigate("/confirmation", { state: { booking: data.booking } });
    } catch (err) {
      console.error(err);
      setError("Server error. Try again.");
    }

    setLoading(false);
  };

  const inputCss =
    "w-full px-3 py-2 rounded-lg bg-[#1a2a26] text-[#cbd5c0] outline-none border border-[#26332f] focus:border-greenish transition";

  return (
    <div className="min-h-screen py-10 px-4 bg-[#0d1513] text-[#cbd5c0]">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/cart")}
        className="mb-6 px-4 py-2 bg-[#1a2a26] rounded-full border border-[#2f3f3a] hover:bg-[#22332e] transition"
      >
        ← Back to Cart
      </button>

      <div className="max-w-3xl mx-auto bg-[#0f1b17]/90 rounded-2xl p-8 shadow-xl border border-[#1f2a28]">

        <h2 className="text-3xl font-semibold mb-2 text-center text-greenish">
          Checkout — Book a Slot
        </h2>

        <div className="mb-6 text-lg text-center opacity-90">
          <strong className="text-greenish">Items:</strong> {cart.length} 
          <span className="mx-2">•</span>
          <strong className="text-greenish">Total:</strong> ₹{total}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name *"
              className={inputCss}
            />
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone *"
              className={inputCss}
            />
          </div>

          {/* Email + Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email *"
              className={inputCss}
            />
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className={inputCss}
            >
              <option>Car</option>
              <option>Bike</option>
              <option>Truck</option>
            </select>
          </div>

          {/* Vehicle Number */}
          <input
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value)}
            placeholder="Vehicle number (optional)"
            className={inputCss}
          />

          {/* Date + Slot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputCss}
            />

            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className={inputCss}
            >
              {SLOTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            rows={3}
            className={inputCss}
          />

          {error && (
            <div className="text-red-400 text-center text-sm font-medium">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-greenish text-white px-6 py-2 rounded-full hover:bg-[#4c6550] transition font-medium"
            >
              {loading ? "Booking..." : `Confirm & Pay ₹${total}`}
            </button>

            <button
              type="button"
              onClick={() => {
                if (!window.confirm("Clear cart?")) return;
                setCart([]);
                localStorage.removeItem("savedCart");
              }}
              className="px-4 py-2 rounded-full border border-[#3a4a45] hover:bg-[#1a2a26] transition"
            >
              Clear Cart
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}