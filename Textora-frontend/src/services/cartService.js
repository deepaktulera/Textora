import api from "./axios";

// Get Cart
export async function getCart() {

    const response = await api.get("/cart");

    return response.data;

}

// Add To Cart
export async function addToCart(data) {

    const response = await api.post("/cart", data);

    return response.data;

}

// Update Cart Quantity
export async function updateCart(productId, quantity) {

    const response = await api.patch(
        `/cart/${productId}`,
        {
            quantity,
        }
    );

    return response.data;

}

// Remove From Cart
export async function removeFromCart(productId) {

    const response = await api.delete(
        `/cart/${productId}`
    );

    return response.data;

}