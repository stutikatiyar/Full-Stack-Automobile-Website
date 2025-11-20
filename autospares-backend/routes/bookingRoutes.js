// routes/bookingRoutes.js
import express from "express";
import Booking from "../models/Booking.js";
import Slot from "../models/Slot.js";
import { sendBookingEmail } from "../utils/sendEmail.js";

const router = express.Router(); // ← YOU MISSED THIS LINE EARLIER!

// SIMPLE BOOKING (FOR BookingPage.jsx)
router.post("/", async (req, res) => {
  try {
    console.log("Simple Booking Received:", req.body);
    return res.status(200).json({
      message: "Booking successful",
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});
// --------------------------
// Helper – normalize date
// --------------------------
function normalizeDate(str) {
  if (!str) return str;

  // already in yyyy-mm-dd
  if (str.includes("-") && str.split("-")[0].length === 4) return str;

  // handle dd/mm/yyyy
  if (str.includes("/")) {
    const [dd, mm, yyyy] = str.split("/");
    return `${yyyy}-${mm}-${dd}`;
  }

  return str;
}

// --------------------------
// GET /api/bookings/slots
// --------------------------
router.get("/slots", async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: "Date required" });

    const isoDate = normalizeDate(date);
    const slots = await Slot.find({ date: isoDate }).lean();

    return res.json({
      date: isoDate,
      slots: slots || [],
    });
  } catch (err) {
    console.error("GET /slots error:", err);
    return res.status(500).json({ message: "Server error fetching slots" });
  }
});

// --------------------------
// POST /api/bookings/checkout
// --------------------------
router.post("/checkout", async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      vehicleType,
      vehicleNumber,
      date,
      timeSlot,
      cartItems,
      totalPrice,
      notes,
    } = req.body;

    if (!name || !phone || !email || !date || !timeSlot || !cartItems?.length) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // normalize & find slot
    // normalize & find slot
const isoDate = normalizeDate(date);

let slotDoc = await Slot.findOne({ date: isoDate, slot: timeSlot });

// ⭐ If slot does NOT exist → CREATE automatically
if (!slotDoc) {
  slotDoc = await Slot.create({
    date: isoDate,
    slot: timeSlot,
    capacity: 5,
    booked: 0
  });
}
    if (slotDoc.disabled) {
      return res.status(400).json({ message: "Selected slot is unavailable." });
    }

    if (slotDoc.booked >= slotDoc.capacity) {
      return res.status(400).json({ message: "Selected slot is full." });
    }

    // book it
    slotDoc.booked += 1;
    await slotDoc.save();

    // create booking
    const booking = await Booking.create({
      name,
      phone,
      email,
      vehicleType,
      vehicleNumber,
      date: isoDate,
      timeSlot,
      cartItems,
      totalPrice,
      notes,
      status: "pending",
    });

    // send email (best effort)
    try {
      await sendBookingEmail(email, name, isoDate, timeSlot, totalPrice);
    } catch (err) {
      console.warn("Email failed:", err);
    }

    return res.json({ message: "Booking successful", booking });
  } catch (err) {
    console.error("POST /checkout:", err);
    return res.status(500).json({ message: "Server error during checkout" });
  }
});

export default router;