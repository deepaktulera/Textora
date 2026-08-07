import api from "./axios";

// Register User
export async function registerUser(userData) {
    const { data } = await api.post("/auth/register", userData);
    return data;
}

// Login User
export async function loginUser(userData) {
    const { data } = await api.post("/auth/login", userData);
    return data;
}

// Get Logged-in User
export async function getProfile() {
    const { data } = await api.get("/user/profile");
    return data;
}