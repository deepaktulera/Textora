import Order from "../models/Order.model.js";
import Cart from "../models/Cart.model.js";

// Place Order
export async function placeOrder(req, res) {
    try {

        const cartItems = await Cart.find({
            user: req.user._id,
        }).populate("productId");

        if (cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty.",
            });
        }

        let totalAmount = 0;

        const products = cartItems.map((item) => {

            totalAmount += item.price;

            return {
                product: item.productId._id,
                quantity: item.quantity,
                price: item.price,
            };

        });

        const order = await Order.create({
            buyer: req.user._id,
            supplier: cartItems[0].productId.supplier,
            products,
            totalAmount,
        });

        await Cart.deleteMany({
            user: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully.",
            order,
        });

    } catch (error) {

        console.error("Place Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}

// Get Orders
export async function getOrders(req, res) {
    try {

        let orders = [];

        if (req.user.role === "buyer") {

            orders = await Order.find({
                buyer: req.user._id,
            })
                .populate("buyer", "fullName email")
                .populate("supplier", "fullName email")
                .populate("products.product")
                .sort({ createdAt: -1 });

        } else {

            orders = await Order.find({
                supplier: req.user._id,
            })
                .populate("buyer", "fullName email")
                .populate("supplier", "fullName email")
                .populate("products.product")
                .sort({ createdAt: -1 });

        }

        return res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });

    } catch (error) {

        console.error("Get Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}

// Get Single Order
export async function getOrder(req, res) {
    try {

        const { id } = req.params;

        const order = await Order.findById(id)
            .populate("buyer", "fullName email")
            .populate("supplier", "fullName email")
            .populate("products.product");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        return res.status(200).json({
            success: true,
            order,
        });

    } catch (error) {

        console.error("Get Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}

// Update Order Status
export async function updateOrder(req, res) {
    try {

        const { id } = req.params;
        const { status } = req.body;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        if (order.supplier.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Access denied.",
            });
        }

        order.status = status;

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order status updated successfully.",
            order,
        });

    } catch (error) {

        console.error("Update Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}

// Cancel Order
export async function cancelOrder(req, res) {
    try {

        const { id } = req.params;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        if (order.buyer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Access denied.",
            });
        }

        if (order.status === "Delivered") {
            return res.status(400).json({
                success: false,
                message: "Delivered order cannot be cancelled.",
            });
        }

        order.status = "Cancelled";

        await order.save();

        return res.status(200).json({
            success: true,
            message: "Order cancelled successfully.",
            order,
        });

    } catch (error) {

        console.error("Cancel Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });

    }
}