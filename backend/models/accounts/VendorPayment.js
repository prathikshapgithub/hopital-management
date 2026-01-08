import mongoose from "mongoose";

const vendorPaymentSchema = new mongoose.Schema({
  vendorName: { type: String, required: true },
  amount: { type: Number, required: true },
  purpose: { type: String, required: true },
  date: { type: String, required: true }
});

export default mongoose.models.VendorPayment || mongoose.model("VendorPayment", vendorPaymentSchema);