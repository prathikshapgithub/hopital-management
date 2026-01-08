import { Schema, model } from 'mongoose';

const noticeSchema = new Schema({
    noticeNumber: { type: Number, required: true },
    noticeDescription: { type: String, required: true },
    noticeDate: { type: String, required: true }
});

const Notice = model('Notice', noticeSchema);

export default Notice;