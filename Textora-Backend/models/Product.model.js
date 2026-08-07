import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: [String],
      enum: ["T-Shirt", "Jeans", "Hoodie", "Jacket" , "Shirt" , "Kurta"],
      required: true
    },

    fabricType: {
      type: [String],
      enum: ["Cotton", "Denim", "Silk" , "Polyester" , "Linen"],
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    minimumOrderQuantity: {
      type: Number,
      required: true,
      min: 50,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    colors: {
      type: [String],
      default: [],
    },

    sizes: {
      type: [String],
      enum: ["S", "M", "L", "XL", "XXL"],
      default: [],
    },

    images: {
      type: [String],
      default: [],
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;