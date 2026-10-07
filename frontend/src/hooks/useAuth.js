import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import { login, register, logout,verifyOtp } from "../services/auth.api.js";






export const useAuth = () => {
  const { user, setUser, loading, setLoading, error, setError } = useContext(AuthContext);

    const handleLogin = async (email, password) => {
        setLoading(true);
        try {
            const data = await login(email, password);
            setUser(data.user);
            setLoading(false);
            return data;
        }
        catch (error) {
            setError(error.message || "An error occurred during login.");
            setLoading(false);
        }
        finally {
            setLoading(false);
        }
    }


    const handleRegister = async (name, email, password) => {
        setLoading(true);
        try {
            const data = await register(name, email, password);
            setUser(data.user);
            setLoading(false);
            return data;
        }
        catch (error) {
            setError(error.message || "An error occurred during registration.");
            throw error;
        }
        finally {
            setLoading(false);
        }
    }

    const handleOtp = async (email, otp) => {
        setLoading(true);
        try {
            const data = await verifyOtp(email, otp);
            setUser(data.user);
            setLoading(false);
            return data;
        }
        catch (error) {
            setError(error.message || "An error occurred during OTP verification.");
            throw error;
        }
        finally {
            setLoading(false);
        }
    }


    const handleLogout = async () => {
        setLoading(true);
        try {
            const data = await logout();
            setUser(null);
            setLoading(false);
            return data;
        }   

        catch (error) {
            throw error;
        }

        finally {
            setLoading(false);
        }
    }


   



    return {
        user,
        setUser,
        loading,
        error,
        handleLogin,
        handleRegister,
        handleLogout,
        handleOtp
    };


    }
