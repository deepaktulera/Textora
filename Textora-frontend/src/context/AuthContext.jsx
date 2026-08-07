import { createContext, useEffect, useState } from "react";
import { getProfile } from "../services/userService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load User
    useEffect(() => {

        async function loadUser() {

            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {

                const response = await getProfile();

                setUser(response.user);

            } catch (error) {

                console.log(error);

                localStorage.removeItem("token");

                setUser(null);

            } finally {

                setLoading(false);

            }

        }

        loadUser();

    }, []);

    // Login
    function login(token, userData) {

        localStorage.setItem("token", token);

        setUser(userData);

    }

    // Logout
    function logout() {

        localStorage.removeItem("token");

        setUser(null);

    }

    // Update User
    function updateAuthUser(updatedUser) {

        setUser(updatedUser);

    }

    return (

        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                updateAuthUser,
                setUser,
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}