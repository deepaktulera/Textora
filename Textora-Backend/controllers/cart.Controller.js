import Cart from "../models/Cart.model.js";
import Product from "../models/Product.model.js";

// Add to Cart
export async function addToCart(req, res) {
    try {
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Product ID and quantity are required.",
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        if (quantity < product.minimumOrderQuantity) {
            return res.status(400).json({
                success: false,
                message: `Minimum order quantity is ${product.minimumOrderQuantity}.`,
            });
        }

        const existingCart = await Cart.findOne({
            user: req.user._id,
            productId,
        });

        if (existingCart) {
            existingCart.quantity += quantity;
            existingCart.price =
                existingCart.quantity * product.price;

            await existingCart.save();

            return res.status(200).json({
                success: true,
                message: "Cart updated successfully.",
                cart: existingCart,
            });
        }

        const cart = await Cart.create({
            user: req.user._id,
            productId,
            quantity,
            price: quantity * product.price,
        });

        return res.status(201).json({
            success: true,
            message: "Product added to cart.",
            cart,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get Cart
export async function getCart(req, res) {
    try {
        const cart = await Cart.find({
            user: req.user._id,
        })
            .populate("productId")
            .populate("user", "fullName email");

        return res.status(200).json({
            success: true,
            cart,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Update Cart
export async function updateCart(req, res) {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        const cart = await Cart.findOne({
            user: req.user._id,
            productId,
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found.",
            });
        }

        const product = await Product.findById(productId);

        if (quantity < product.minimumOrderQuantity) {
            return res.status(400).json({
                success: false,
                message: `Minimum order quantity is ${product.minimumOrderQuantity}.`,
            });
        }

        cart.quantity = quantity;
        cart.price = quantity * product.price;

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart updated successfully.",
            cart,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Remove from Cart
export async function removeFromCart(req, res) {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOneAndDelete({
            user: req.user._id,
            productId,
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product removed from cart.",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}