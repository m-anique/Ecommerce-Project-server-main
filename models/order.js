const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName:  { type: String },
  email:         { type: String },
  phone:         { type: String },
  address:       { type: String },
  paymentMethod: { type: String },
  items: [
    {
      product:  { type: String },
      name:     { type: String },
      price:    { type: Number },
      quantity: { type: Number },
    }
  ],
  totalPrice: { type: Number },
  status:     { type: String, default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);