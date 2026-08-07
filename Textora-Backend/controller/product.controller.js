import Product from "../models/Product.model.js";

// Add Product
export async function addProduct(req, res) {
    try {
        let imageUrls = [];

        if (req.files && req.files.length > 0) {
            imageUrls = req.files.map(file => file.path);
        } else if (req.body.images) {
            imageUrls = Array.isArray(req.body.images)
                ? req.body.images
                : [req.body.images];
        }

        const {
            productName,
            description,
            category,
            fabricType,
            price,
            minimumOrderQuantity,
            stock,
            colors,
            sizes,
            isAvailable,
        } = req.body;

        if (
            !productName ||
            !description ||
            !category ||
            !fabricType ||
            price == null ||
            minimumOrderQuantity == null ||
            stock == null
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields.",
            });
        }

        const product = await Product.create({
            supplier: req.user._id,
            productName: productName.trim(),
            description: description.trim(),
            category,
            fabricType,
            price,
            minimumOrderQuantity,
            stock,
            colors,
            sizes,
            images: imageUrls,
            isAvailable,
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully.",
            product,
        });

    } catch (error) {
        console.error("Add Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get All Products
export async function allProducts(req, res) {
    try {

        const products = await Product.find()
            .populate("supplier", "fullName email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            products,
        });

    } catch (error) {

        console.error("Get Products Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get Single Product
export async function getProduct(req, res) {
    try {

        const { id } = req.params;

        const product = await Product.findById(id)
            .populate("supplier", "fullName email");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        return res.status(200).json({
            success: true,
            product,
        });

    } catch (error) {

        console.error("Get Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Update Product
export async function updateProduct(req, res) {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        if (product.supplier.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this product.",
            });
        }

        let imageUrls = product.images;

        if (req.files && req.files.length > 0) {
            imageUrls = req.files.map(file => file.path);
        } else if (req.body.images) {
            imageUrls = Array.isArray(req.body.images)
                ? req.body.images
                : [req.body.images];
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            {
                ...req.body,
                images: imageUrls,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            product: updatedProduct,
        });

    } catch (error) {

        console.error("Update Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Delete Product
export async function deleteProduct(req, res) {
    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        if (product.supplier.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this product.",
            });
        }

        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully.",
        });

    } catch (error) {

        console.error("Delete Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}