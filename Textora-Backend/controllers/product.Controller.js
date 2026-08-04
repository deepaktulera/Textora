import Product from "../models/Product.model.js";

// Add Product
export async function addProduct(req, res) {
    try {
        const imageUrls = req.files?.map(file => file.path) || [];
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
        } = req.body;

        // Check required fields
        if (
            !productName ||
            !description ||
            !category ||
            !fabricType ||
            price === undefined ||
            stock === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields.",
            });
        }

        // Create product
        const product = await Product.create({
            supplier: req.user._id,
            productName,
            description,
            category,
            fabricType,
            price,
            minimumOrderQuantity,
            stock,
            colors,
            sizes,
            images: imageUrls
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully.",
            product,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get all products
export async function allProducts(req, res) {
    try {

        // Find all products
        const products = await Product.find()
            .populate("supplier", "fullName email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            products,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Get single product
export async function getProduct(req, res) {
    try {

        const { id } = req.params;

        // Find product by id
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
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Update product
export async function updateProduct(req, res) {
    try {

        const { id } = req.params;

        // Find product
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }
        let imageUrls = product.images;

        if (req.files && req.files.length > 0) {
            imageUrls = req.files.map(file => file.path);
        }

        product.images = imageUrls;


        // Check product owner
        if (product.supplier.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this product.",
            });
        }

        // Update product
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
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}

// Delete product
export async function deleteProduct(req, res) {
    try {

        const { id } = req.params;

        // Find product
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        // Check product owner
        if (product.supplier.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this product.",
            });
        }

        // Delete product
        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully.",
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
}