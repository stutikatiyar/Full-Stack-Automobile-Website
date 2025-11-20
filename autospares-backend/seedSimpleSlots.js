import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import Slot from "./models/Slot.js";

const DAYS = 30;
const TIMES = ["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected");

  const today = new Date();

  for (let i = 0; i < DAYS; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");

    const dateStr = `${yyyy}-${mm}-${dd}`; // YYYY-MM-DD FIXED

    for (const t of TIMES) {
      await Slot.create({
        date: dateStr,
        slot: t,
        capacity: t === "10:00 AM" || t === "02:00 PM" ? 0 : 5,
        booked: 0,
        disabled: t === "10:00 AM" || t === "02:00 PM"
      });
    }
    console.log("Seeded", dateStr);
  }

  await mongoose.disconnect();
  console.log("Done");
}

seed();