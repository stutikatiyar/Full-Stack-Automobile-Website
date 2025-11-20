import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },

    vehicleType: { type: String, required: true },   // Bike / Car / Truck
    vehicleNumber: { type: String, required: true }, // Need this in checkout

    date: { type: String, required: true },
    timeSlot: { type: String, required: true },

    cartItems: { type: Array, required: true },      // All added items
    totalPrice: { type: Number, required: true },    // Calculated total

    notes: { type: String },                         // Optional notes

    status: { type: String, default: "pending" },    // pending / confirmed
  },
  { timestamps: true }
);

export default mongoose.model("Booking", BookingSchema);