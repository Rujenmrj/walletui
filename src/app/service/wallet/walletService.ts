import type { WalletResponse } from "@/app/types/wallet";
import api from "../api/axiosInstance";
import type ApiResponse from "@/app/types/ApiResponse";
import { toast } from "react-toastify";

export const getWallet = async (userId: string): Promise<WalletResponse> => {
    try {
        const response = await api.get<ApiResponse<WalletResponse>>("/wallet/user/" + userId);
        if (response.data.success)
            return response.data.data;
        else
            throw new Error(response.data.message);
    } catch (error: any) {
        toast.error(error.response?.data?.message || error.message);
        throw error;
    }
}