export interface LoginRequest {
    identifier: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    displayName: string;
    email: string;
    phoneNumber: string;
    password: string;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    username: string;
    issuedAt: Date;
    expiresAt: Date;
}

export interface ValidationRequest {
    token?: string;
}

export interface UserResponse {
    username: string;
    userId: string;
    displayName: string;
    email: string;
    phoneNumber: string;
    userState: string;
}