import { Schema, model } from 'mongoose';

const facultySchema = new Schema({
  name: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  isAdmin: { type: Boolean, default: false }
});

const Faculty = model('Faculty', facultySchema);

export default Faculty;
