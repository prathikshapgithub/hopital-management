import { Schema, model } from 'mongoose';

const attendanceSchema = new Schema({
    attendance: { type: Number, default: 0 }
});

const Attendance = model('Attendance', attendanceSchema);

export default Attendance;