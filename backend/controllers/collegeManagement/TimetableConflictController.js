import LectureSchedule from "../../models/collegeManagement/LectureSchedule.js";

export async function detectConflicts(req, res) {
  try {
    const schedules = await LectureSchedule.find();

    const conflicts = [];

    // Example: Detect overlapping lectures for the same faculty, room, or subject
    for (let i = 0; i < schedules.length; i++) {
      for (let j = i + 1; j < schedules.length; j++) {
        const a = schedules[i];
        const b = schedules[j];
        if (
          a.day === b.day &&
          (
            a.faculty === b.faculty ||
            a.room === b.room ||
            a.subject === b.subject
          )
        ) {
          // Check for time overlap
          if (
            (a.startTime < b.endTime && a.endTime > b.startTime)
          ) {
            if (a.faculty === b.faculty) {
              conflicts.push({
                type: "Faculty Conflict",
                details: `Faculty "${a.faculty}" has overlapping lectures on ${a.day} (${a.startTime}-${a.endTime} and ${b.startTime}-${b.endTime})`
              });
            }
            if (a.room === b.room) {
              conflicts.push({
                type: "Room Conflict",
                details: `Room "${a.room}" is double-booked on ${a.day} (${a.startTime}-${a.endTime} and ${b.startTime}-${b.endTime})`
              });
            }
            if (a.subject === b.subject) {
              conflicts.push({
                type: "Subject Conflict",
                details: `Subject "${a.subject}" has overlapping lectures on ${a.day} (${a.startTime}-${a.endTime} and ${b.startTime}-${b.endTime})`
              });
            }
          }
        }
      }
    }

    res.json(conflicts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}