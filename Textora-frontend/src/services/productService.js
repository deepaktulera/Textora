import api from "./axios";

// Get All Products
export async function getProducts() {
    const { data } = await api.get("/product");
    return data;
}
export async function getAllProducts() {
    const { data } = await api.get("/product");
    return data;
}

// Get Single Product
export async function getProduct(id) {
    const { data } = await api.get(`/product/${id}`);
    return data;
}

// Add Product
export async function addProduct(formData) {
    const { data } = await api.post("/product", formData);
    return data;
}

// Update Product
export async function updateProduct(id, formData) {
    const { data } = await api.put(`/product/${id}`, formData);
    return data;
}

// Delete Product
export async function deleteProduct(id) {
    const { data } = await api.delete(`/product/${id}`);
    return data;
}