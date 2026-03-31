import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

const QR_ELEMENT_ID = "qr-scanner-container";

export default function QRScanner({ onScan }: { onScan: (data: string) => void }) {
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const startedRef = useRef(false);

    useEffect(() => {
        const el = document.getElementById(QR_ELEMENT_ID);
        if (!el) return;
        el.innerHTML = "";

        const scanner = new Html5Qrcode(QR_ELEMENT_ID);
        scannerRef.current = scanner;

        const startScanner = async () => {
            try {
                await scanner.start(
                    { facingMode: "environment" },
                    { fps: 10, qrbox: 250 },
                    async (decodedText: string) => {
                        onScan(decodedText);

                        if (startedRef.current) {
                            startedRef.current = false;
                            await scanner.stop();
                            await scanner.clear();
                        }
                    },
                    () => { }
                );

                startedRef.current = true;

            } catch (err) {
                console.error("Camera start failed:", err);
            }
        };

        startScanner();

        return () => {
            if (scannerRef.current && startedRef.current) {
                scannerRef.current
                    .stop()
                    .then(() => scannerRef.current?.clear())
                    .catch(() => { });
            }

            startedRef.current = false;
        };
    }, []);

    return (
        <div
            id={QR_ELEMENT_ID}
            style={{
                width: "100%",
                height: "100%",
                position: "relative"
            }}
        />
    );
}