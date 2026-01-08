import mongoose from 'mongoose';

const SprintSchema = new mongoose.Schema({
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  // Add other fields as needed
});

const Sprint = mongoose.model('Sprint', SprintSchema);

export default Sprint; 