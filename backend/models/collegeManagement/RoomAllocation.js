import mongoose from "mongoose";

const roomAllocationSchema = new mongoose.Schema({
  // Basic Information
  roomNumber: { type: String, required: true, unique: true },
  roomName: { type: String, required: true },
  building: { type: String, required: true },
  floor: { type: Number, required: true },
  
  // Room Type and Category
  type: { 
    type: String, 
    enum: ["Lecture Room", "Laboratory", "Computer Lab", "Seminar Hall", "Conference Room", "Auditorium", "Tutorial Room", "Project Room", "Examination Hall", "Staff Room", "Other"],
    required: true 
  },
  category: { 
    type: String, 
    enum: ["General", "Department Specific", "Research", "Administrative", "Special Purpose"],
    default: "General"
  },
  
  // Capacity and Space
  capacity: { type: Number, required: true },
  area: { type: Number }, // Area in square feet
  seatingArrangement: { 
    type: String, 
    enum: ["Theater Style", "Classroom Style", "U-Shape", "Round Table", "Computer Lab Style", "Flexible"],
    default: "Classroom Style"
  },
  
  // Facilities and Equipment
  facilities: [{
    name: { type: String, required: true },
    description: { type: String },
    isWorking: { type: Boolean, default: true },
    lastMaintenance: { type: Date }
  }],
  
  // Technology and Infrastructure
  hasProjector: { type: Boolean, default: false },
  hasWhiteboard: { type: Boolean, default: true },
  hasBlackboard: { type: Boolean, default: false },
  hasAudioSystem: { type: Boolean, default: false },
  hasVideoSystem: { type: Boolean, default: false },
  hasAirConditioning: { type: Boolean, default: false },
  hasHeating: { type: Boolean, default: false },
  hasVentilation: { type: Boolean, default: true },
  hasInternet: { type: Boolean, default: false },
  hasComputers: { type: Boolean, default: false },
  computerCount: { type: Number, default: 0 },
  
  // Accessibility
  isWheelchairAccessible: { type: Boolean, default: false },
  hasElevatorAccess: { type: Boolean, default: false },
  hasRampAccess: { type: Boolean, default: false },
  
  // Department Assignment
  assignedDepartment: { type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment' },
  isShared: { type: Boolean, default: false },
  sharedDepartments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'CollegeDepartment' }],
  
  // Availability and Scheduling
  isAvailable: { type: Boolean, default: true },
  availabilitySchedule: {
    monday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    tuesday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    wednesday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    thursday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    friday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    saturday: { start: String, end: String, isAvailable: { type: Boolean, default: true } },
    sunday: { start: String, end: String, isAvailable: { type: Boolean, default: true } }
  },
  
  // Maintenance and Status
  status: { 
    type: String, 
    enum: ['Available', 'Under Maintenance', 'Reserved', 'Out of Service', 'Renovation'],
    default: 'Available'
  },
  maintenanceSchedule: {
    lastMaintenance: { type: Date },
    nextMaintenance: { type: Date },
    maintenanceNotes: { type: String }
  },
  
  // Booking and Reservation
  requiresBooking: { type: Boolean, default: false },
  bookingAdvanceDays: { type: Number, default: 0 }, // Days in advance booking required
  maxBookingDuration: { type: Number, default: 120 }, // Maximum booking duration in minutes
  
  // Cost and Billing
  hourlyRate: { type: Number, default: 0 }, // For external bookings
  isFreeForInternal: { type: Boolean, default: true },
  
  // Location and Directions
  location: {
    building: { type: String, required: true },
    floor: { type: Number, required: true },
    wing: { type: String },
    directions: { type: String } // Directions to reach the room
  },
  
  // Contact and Management
  roomIncharge: {
    name: { type: String },
    email: { type: String },
    phone: { type: String }
  },
  
  // Additional Information
  description: { type: String },
  specialInstructions: { type: String }, // Special instructions for using the room
  restrictions: [{ type: String }], // Any restrictions on room usage
  
  // Created and Updated Info
  createdBy: { type: String },
  updatedBy: { type: String }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for full room identifier
roomAllocationSchema.virtual('fullRoomName').get(function() {
  return `${this.building} - ${this.roomName} (${this.roomNumber})`;
});

// Virtual for room availability status
roomAllocationSchema.virtual('availabilityStatus').get(function() {
  if (!this.isAvailable) return 'Unavailable';
  if (this.status !== 'Available') return this.status;
  return 'Available';
});

// Virtual for room utilization (to be calculated based on bookings)
roomAllocationSchema.virtual('utilizationRate').get(function() {
  // This would be calculated based on actual bookings
  return 0;
});

// Pre-save middleware
roomAllocationSchema.pre('save', function(next) {
  // Auto-generate room name if not provided
  if (!this.roomName) {
    this.roomName = `Room ${this.roomNumber}`;
  }
  
  // Set default availability schedule if not provided
  if (!this.availabilitySchedule) {
    this.availabilitySchedule = {
      monday: { start: "08:00", end: "18:00", isAvailable: true },
      tuesday: { start: "08:00", end: "18:00", isAvailable: true },
      wednesday: { start: "08:00", end: "18:00", isAvailable: true },
      thursday: { start: "08:00", end: "18:00", isAvailable: true },
      friday: { start: "08:00", end: "18:00", isAvailable: true },
      saturday: { start: "08:00", end: "14:00", isAvailable: true },
      sunday: { start: "00:00", end: "00:00", isAvailable: false }
    };
  }
  
  next();
});

// Index for efficient queries
roomAllocationSchema.index({ roomNumber: 1 });
roomAllocationSchema.index({ type: 1, isAvailable: 1 });
roomAllocationSchema.index({ assignedDepartment: 1 });
roomAllocationSchema.index({ building: 1, floor: 1 });

export default mongoose.model("RoomAllocation", roomAllocationSchema);