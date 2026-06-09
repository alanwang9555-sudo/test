const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a menu item name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [500, 'Description cannot be more than 500 characters']
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price cannot be negative']
    },
    category: {
      type: String,
      enum: ['Classic Cutlet', 'Spicy Cutlet', 'Premium Cutlet', 'Combo', 'Sides', 'Beverages'],
      default: 'Classic Cutlet'
    },
    imageUrl: {
      type: String,
      default: 'https://via.placeholder.com/300?text=Chicken+Cutlet'
    },
    available: {
      type: Boolean,
      default: true
    },
    quantity: {
      type: Number,
      default: 100,
      min: [0, 'Quantity cannot be negative']
    },
    spicyLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Spicy', 'Extra Spicy'],
      default: 'Mild'
    },
    ratings: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviews: [{
      customerId: mongoose.Schema.Types.ObjectId,
      rating: Number,
      comment: String,
      createdAt: { type: Date, default: Date.now }
    }],
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
