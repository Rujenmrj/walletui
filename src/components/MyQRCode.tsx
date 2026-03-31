import { QRCodeCanvas } from "qrcode.react";

export default function MyQRCode({ size, qrString }: { size?: number, qrString: string }) {
    return (
        <div className="flex flex-col items-center gap-4">
            <QRCodeCanvas
                value={qrString}
                bgColor="#ffffff"
                fgColor="#000000"
                level="M"
                size={size}
            />

            <p className="text-sm text-gray-500">
                Scan this QR to pay
            </p>
        </div>
    );
}