// controllers/orderController.js
const Order = require('../models/Order');

// 1. Create & Save New Order Record
exports.createOrderRecord = async (req, res) => {
    try {
        const {
            userId,
            userEmail,
            fullName,
            name,
            email,
            phone,
            address,
            city,
            pincode,
            paymentId,
            orderId,
            items,
            amount,
            totalAmount
        } = req.body;

        const cleanEmail = (email || userEmail || '').trim().toLowerCase();
        const numericAmount = Number(String(amount ?? totalAmount ?? 0).replace(/[^\d.]/g, '')) || 0;

        // Sanitize items array so string prices like "₹4,999" don't cause Mongoose CastError
        const sanitizedItems = Array.isArray(items)
            ? items.map((item) => ({
                name: item.name || 'Royal Jewelry Piece',
                price: Number(String(item.price ?? 0).replace(/[^\d.]/g, '')) || 0,
                quantity: Number(item.quantity) || 1,
                imageUrl: item.imageUrl || item.image || '',
                selectedSize: item.selectedSize || ''
            }))
            : [];

        const newOrder = new Order({
            userId: userId || '',
            userEmail: cleanEmail,
            fullName: fullName || name || 'Valued Customer',
            name: fullName || name || 'Valued Customer',
            email: cleanEmail,
            phone: phone || 'N/A',
            address: address || 'N/A',
            city: city || 'N/A',
            pincode: pincode || '000000',
            paymentId: paymentId || '',
            razorpayPaymentId: paymentId || '',
            orderId: orderId || `RJ-${Date.now()}`,
            razorpayOrderId: orderId || '',
            items: sanitizedItems,
            amount: numericAmount,
            totalAmount: numericAmount,
            status: 'Processing',
            orderStatus: 'Processing',
            paymentStatus: 'SUCCESS'
        });

        await newOrder.save();

        res.status(201).json({
            success: true,
            message: 'Order successfully saved to database',
            order: newOrder
        });
    } catch (error) {
        console.error("🔴 Order Saving Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Update Order Status (Processing -> Shipped -> Delivered)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const orderId = req.params.id;

        const updatedOrder = await Order.findOneAndUpdate(
            {
                $or: [
                    { _id: orderId.match(/^[0-9a-fA-F]{24}$/) ? orderId : null },
                    { orderId: orderId }
                ]
            },
            { orderStatus: status, status: status },
            { new: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        res.json({
            success: true,
            message: 'Order status updated successfully',
            order: updatedOrder
        });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating status'
        });
    }
};