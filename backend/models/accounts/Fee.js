import mongoose from "mongoose";

const installmentSchema = new mongoose.Schema({
  installmentName: { type: String, required: true },
  percentage: { type: Number, required: true },
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  penalty: { type: Number, default: 0 },
  penaltyDays: { type: Number, default: 0 }
});

const feeSchema = new mongoose.Schema({
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment', required: true },
  academicYear: { type: String, required: true, default: () => `${new Date().getFullYear()}-${new Date().getFullYear() + 1}` },
  feeStructure: {
    tuition: { type: Number, default: 0 },
    hostel: { type: Number, default: 0 },
    transport: { type: Number, default: 0 },
    other: { type: Number, default: 0 }
  },
  installments: [installmentSchema]
}, { timestamps: true });

export default mongoose.models.Fee || mongoose.model("Fee", feeSchema);