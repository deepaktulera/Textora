import Cart from "../models/Cart.model.js";
import Product from "../models/Product.model.js";

// Add to Cart
export async function addToCart(req, res) {
    try {

        const { productId, quantity } = req.body;

        // Validate fields
        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Product ID and quantity are required.",
            });
        }

        // Find product
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        // Check stock
        if (quantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: "Requested quantity exceeds available stock.",
            });
        }

        // Check minimum order quantity
        if (quantity < product.minimumOrderQuantity) {
            return res.status(400).json({
                success: false,
                message: `Minimum order quantity is ${product.minimumOrderQuantity}.`,
            });
        }

        // Check existing cart item
        let cart = await Cart.findOne({
            user: req.user._id,
            productId,
        });

        if (cart) {

            const updatedQuantity = cart.quantity + quantity;

            if (updatedQuantity > product.stock) {
                return res.status(400).json({
                    success: false,
                    message: "Requested quantity exceeds available stock.",
                });
            }

            cart.quantity = updatedQuantity;
            cart.price = updatedQuantity * product.price;

            await cart.save();

            return res.status(200).json({
                success: true,
                message: "Cart updated successfully.",
                cart,
            });
        }

        // Create cart item
        cart = await Cart.create({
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

        console.error("Add To Cart Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get Cart
export async function getCart(req, res) {
    try {

        let cart = await Cart.find({
            user: req.user._id,
        })
            .populate("productId")
            .populate("user", "fullName email")
            .sort({ createdAt: -1 });

        // Find invalid cart items
        const invalidItems = cart.filter(item => item.productId === null);

        // Delete them from DB
        if (invalidItems.length > 0) {
            await Cart.deleteMany({
                _id: {
                    $in: invalidItems.map(item => item._id),
                },
            });
        }

        // Keep only valid items
        cart = cart.filter(item => item.productId !== null);

        return res.status(200).json({
            success: true,
            count: cart.length,
            cart,
        });

        return res.status(200).json({
            success: true,
            count: cart.length,
            cart,
        });

    } catch (error) {

        console.error("Get Cart Error:", error);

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

        if (!quantity) {
            return res.status(400).json({
                success: false,
                message: "Quantity is required.",
            });
        }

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

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        if (quantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: "Requested quantity exceeds available stock.",
            });
        }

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

        console.error("Update Cart Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Remove From Cart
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

        console.error("Remove Cart Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}