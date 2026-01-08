import Notice from "../models/Notice.js";

export async function getAllNotice(req, res) {
    try {
        const notice = await find();
        if (!notice) {
            return res.status(404).json({ message: 'Admin not found' });
        }
        res.json(notice);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function addNotice(req, res) {
    try {
        const newNotice = new Notice(req.body);
        await newNotice.save();
        res.status(201).json({
            message: "Notice added Successfully",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function deleteNotice(req, res) {
    try {
        const deleteNotice = await findByIdAndDelete(req.params.id);
        if (!deleteNotice) {
            return res.status(404).json({ message: "Notice not found" });
        }
        res.json({
            message: "Notice deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}