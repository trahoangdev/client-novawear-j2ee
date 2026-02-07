import React, { createContext, useContext, useState, useEffect } from "react";
import { User, AuthResponse } from "@/types/auth";

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: AuthResponse) => void;
    logout: () => void;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("user");
            const storedToken = localStorage.getItem("token");

            if (storedUser && storedToken) {
                const parsedUser = JSON.parse(storedUser);
                // Validate user structure has roles
                if (parsedUser && Array.isArray(parsedUser.roles)) {
                    setUser(parsedUser);
                    setToken(storedToken);
                } else {
                    // Invalid data (e.g. from old mock login), clear it
                    localStorage.removeItem("user");
                    localStorage.removeItem("token");
                }
            }
        } catch (error) {
            console.error("Failed to restore auth state:", error);
            localStorage.removeItem("user");
            localStorage.removeItem("token");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const login = (data: AuthResponse) => {
        const userData: User = {
            id: data.id,
            email: data.email,
            fullName: data.fullName,
            roles: data.roles || [], // Ensure roles is always an array
        };

        setUser(userData);
        setToken(data.token);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", data.token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    // Safe check for roles array
    const isAdmin = Array.isArray(user?.roles) && user.roles.includes("ADMIN");
    const isAuthenticated = !!token;

    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated, isLoading, login, logout, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
