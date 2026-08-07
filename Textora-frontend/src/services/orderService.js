import api from "./axios";

// Place Order
export async function placeOrder() {

    const response = await api.post("/order");

    return response.data;

}

// Get Orders
export async function getOrders() {

    const response = await api.get("/order");

    return response.data;

}

// Get Single Order
export async function getOrder(id) {

    const response = await api.get(
        `/order/${id}`
    );

    return response.data;

}

// Update Order Status
export async function updateOrder(id, status) {

    const response = await api.patch(
        `/order/${id}`,
        {
            status,
        }
    );

    return response.data;

}

// Cancel Order
export async function cancelOrder(id) {

    const response = await api.delete(
        `/order/${id}`
    );

    return response.data;

}