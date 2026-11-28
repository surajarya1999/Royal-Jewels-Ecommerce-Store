// models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: String },
    userEmail: { type: String },
    fullName: { type: String, required: true },
    name: { type: String },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    items: [
        {
            name: String,
            price: Number,
            quantity: { type: Number, default: 1 },
            imageUrl: String,
            image: String,
            selectedSize: String
        }
    ],
    amount: { type: Number, required: true },
    totalAmount: { type: Number },
    orderId: { type: String },
    paymentId: { type: String },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
    status: { type: String, default: 'Processing' },
    orderStatus: { type: String, default: 'Processing' },
    paymentStatus: { type: String, default: 'SUCCESS' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);