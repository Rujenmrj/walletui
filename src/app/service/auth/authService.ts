import api from "@/app/service/api/axiosInstance";
import type ApiResponse from "@/app/types/ApiResponse";
import type { LoginRequest, AuthResponse, ValidationRequest, UserResponse, RegisterRequest } from "@/app/types/auth";
import { toast } from "react-toastify";

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
    try {
        const response = await api.post<ApiResponse<AuthResponse>>("/auth/login", data);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.response?.data?.message || error.message);
        throw error;
    }
}

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
        const response = await api.post<ApiResponse<AuthResponse>>("/auth/register", data);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.message);
        throw error;
    }
}

export const refresh = async (data: ValidationRequest): Promise<UserResponse> => {
    try {
        const response = await api.post<ApiResponse<UserResponse>>("/auth/refresh", data);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.message);
        throw error;
    }
}

export const validate = async (data: ValidationRequest): Promise<UserResponse> => {
    try {
        const response = await api.post<ApiResponse<UserResponse>>("/user/validate", data);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.message);
        throw error;
    }
}

export const verify = async (userId: string): Promise<UserResponse> => {
    try {
        const response = await api.post<ApiResponse<UserResponse>>(`/auth/${userId}/verify`);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.message);
        throw error;
    }
}
