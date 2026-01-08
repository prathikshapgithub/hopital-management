import mongoose from "mongoose";

const libraryBookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  quantity: { type: Number, required: true },
  availableQuantity: { type: Number, required: true },
  category: { type: String, required: true },
  subCategory: { type: String },
  publisher: { type: String, required: true },
  edition: { type: String },
  yearOfPublication: { type: Number },
  location: { type: String, required: true }, // Shelf/Row number
  price: { type: Number },
  description: { type: String },
  coverImage: { type: String },
  status: { 
    type: String, 
    enum: ['available', 'partially_available', 'not_available'],
    default: 'available'
  },
  totalIssues: { type: Number, default: 0 },
  addedAt: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now }
});

// Middleware to update status based on quantity
libraryBookSchema.pre('save', function(next) {
  this.availableQuantity = this.availableQuantity || this.quantity;
  if (this.availableQuantity === 0) {
    this.status = 'not_available';
  } else if (this.availableQuantity < this.quantity) {
    this.status = 'partially_available';
  } else {
    this.status = 'available';
  }
  this.lastUpdated = Date.now();
  next();
});

export default mongoose.model("LibraryBook", libraryBookSchema);