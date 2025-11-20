import mongoose from "mongoose";

const SlotSchema = new mongoose.Schema({
  date: { type: String, required: true },  // MUST be yyyy-mm-dd
  slot: { type: String, required: true },
  capacity: { type: Number, default: 5 },
  booked: { type: Number, default: 0 },
  disabled: { type: Boolean, default: false }
});

export default mongoose.model("Slot", SlotSchema);