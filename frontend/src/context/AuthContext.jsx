import { createContext, useState, useEffect } from "react";
import { getCurrentUser } from "../services/auth.api.js";   // apne function ka sahi naam/path

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);  // app khulte waqt getMe ke liye
    const [loading, setLoading] = useState(false);         // login/register/otp button ke liye
    const [error, setError] = useState(null);

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getCurrentUser();
                setUser(data.user || data);
            } catch (err) {
                // logged in nahi hai, koi baat nahi
            } finally {
                setAuthLoading(false);
            }
        };
        getAndSetUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, setUser, loading, setLoading, authLoading, error, setError }}
        >
            {children}
        </AuthContext.Provider>
    );
};