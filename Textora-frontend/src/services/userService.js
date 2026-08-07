import api from "./axios";

// Get Logged In User Profile
export async function getProfile() {

    const response = await api.get("/user/profile");

    return response.data;

}

// Update Logged In User
export async function updateProfile(userData) {

    const response = await api.patch(
        "/user/profile",
        userData
    );

    return response.data;

}

// Delete Logged In User
export async function deleteProfile() {

    const response = await api.delete("/user/profile");

    return response.data;

}

// Get User By Id (Optional)
export async function getUser(id) {

    const response = await api.get(`/user/${id}`);

    return response.data;

}

// Update User By Id (Admin/Future)
export async function updateUser(id, userData) {

    const response = await api.patch(
        `/user/${id}`,
        userData
    );

    return response.data;

}

// Delete User By Id (Admin/Future)
export async function deleteUser(id) {

    const response = await api.delete(`/user/${id}`);

    return response.data;

}