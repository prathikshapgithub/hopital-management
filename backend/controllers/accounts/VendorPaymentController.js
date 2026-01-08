import VendorPayment from "../../models/accounts/VendorPayment.js";

// Add a vendor payment
export async function addVendorPayment(req, res) {
  try {
    const payment = new VendorPayment(req.body);
    await payment.save();
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all vendor payments
export async function getAllVendorPayments(req, res) {
  try {
    const payments = await VendorPayment.find();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a vendor payment
export async function deleteVendorPayment(req, res) {
  try {
    const { id } = req.params;
    await VendorPayment.findByIdAndDelete(id);
    res.json({ message: "Vendor payment deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}