export interface User {
    id: number;
    email: string;
    fullName: string;
    roles: string[];
}

export interface AuthResponse {
    token: string;
    type: string;
    id: number;
    email: string;
    fullName: string;
    roles: string[];
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}
