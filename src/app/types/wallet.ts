export interface WalletResponse {
    walletId: string;
    userId: string;
    type: string;
    status: string;
    balance: number;
    pendingBalance: number;
}