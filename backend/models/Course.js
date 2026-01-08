import { Schema, model } from 'mongoose';

const courseSchema = new Schema({
    name: { type: String, required: true, unique: true },
});

const Course = model('Course', courseSchema);

export default Course;
