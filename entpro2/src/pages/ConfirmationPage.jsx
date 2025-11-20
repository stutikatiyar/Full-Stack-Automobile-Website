import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const booking = state?.booking;

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#cbd5c0]">
        <p>No booking data found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1513] text-[#dfe7e3] flex items-center justify-center p-6">
      
      <div className="
        w-full max-w-2xl
        bg-[#0f1b17]/95 
        border border-[#1f2a28] 
        rounded-3xl 
        shadow-[0_0_50px_rgba(0,0,0,0.4)]
        p-10 
        animate-fadeIn
      ">

        {/* SUCCESS Icon */}
        <div className="flex justify-center mb-4">
          <div className="
            w-16 h-16 
            rounded-full 
            bg-greenish/20 
            border border-greenish 
            flex items-center justify-center
            text-greenish text-3xl
            shadow-[0_0_20px_rgba(0,255,90,0.15)]
          ">
            ✓
          </div>
        </div>

        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-3 text-greenish">
          Booking Confirmed
        </h2>

        <p className="text-center text-lg mb-8 opacity-80">
          Thank you, <span className="font-semibold">{booking.name}</span>.
        </p>

        {/* Booking Details Box */}
        <div className="
          bg-[#1a2723] 
          border border-[#2f3f3a] 
          rounded-2xl 
          p-6 
          space-y-4
        ">
          <div className="flex justify-between">
            <span className="opacity-70">Booking ID:</span>
            <span className="font-medium">{booking._id}</span>
          </div>

          <div className="flex justify-between">
            <span className="opacity-70">Date:</span>
            <span className="font-medium">{booking.date}</span>
          </div>

          <div className="flex justify-between">
            <span className="opacity-70">Slot:</span>
            <span className="font-medium">{booking.timeSlot}</span>
          </div>

          <div className="flex justify-between">
            <span className="opacity-70">Total:</span>
            <span className="font-bold text-greenish">₹{booking.totalPrice}</span>
          </div>
        </div>

        {/* Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/")}
            className="
              bg-greenish 
              hover:bg-[#4c6550] 
              text-white px-10 py-3 rounded-full 
              text-lg font-medium
              transition-all 
              hover:scale-105
              shadow-lg
            "
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}