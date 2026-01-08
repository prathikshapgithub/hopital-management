import Course from "../models/Course.js";

export async function getAllCourses(req, res) {
    try {
        const courses = await find();
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function getCourseById(req, res) {
    try {
        const course = await findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function createCourse(req, res) {
    try {
        const newCourse = new Course(req.body);
        await newCourse.save();
        res.status(201).json({
            message: "Course created Successfully",
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export async function updateCourse(req, res) {
    try {
        const updatedCourse = await findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json({
            message: "Course details Updated!"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export async function deleteCourse(req, res) {
    try {
        const findCourse = await findOne({ name: req.params.name });

        if (!findCourse) {
            return res.status(404).json({ message: "Course not found" });
        }

        const deletedCourse = await findByIdAndDelete(findCourse._id);
        if (!deletedCourse) {
            return res.status(404).json({ message: "Course not found" });
        }

        res.json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
