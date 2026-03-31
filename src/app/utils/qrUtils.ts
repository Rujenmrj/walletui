export function qrStringGenerator(data: string) {
    return data;
}

export default function StaticQrGenerator(walletId: string) {

    const qrData = {
        walletId: walletId,
    }

    return JSON.stringify(qrData);
}