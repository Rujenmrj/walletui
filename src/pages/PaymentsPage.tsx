import { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { QrCode, ScanLine, Smartphone, History } from 'lucide-react';
import QRScanner from '@/components/QRScanner';
import MyQRCode from '@/components/MyQRCode';
import StaticQrGenerator, { qrStringGenerator } from '@/app/utils/qrUtils';
import { validate } from "@/app/service/auth/authService";
import { getSession } from "@/app/session/sessionContoller";
import { getWallet } from "@/app/service/wallet/walletService";

export function PaymentsPage() {
  const [activeTab, setActiveTab] = useState<'scan' | 'myqr'>('scan');
  const [qrData, setQrData] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = getSession();
        if (!token) return;

        const user = await validate({ token });
        const wallet = await getWallet(user.userId);

        const qr = qrStringGenerator(wallet.walletId);
        setQrData(qr);

      } catch (error) {
        console.error("QR setup failed", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-2xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-500">Scan or present a QR code to pay or receive money</p>
      </div>

      {/* Tabs */}
      <div className="flex rounded-xl bg-gray-100 p-1">
        <button
          onClick={() => setActiveTab('scan')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'scan' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <ScanLine size={18} />
          Scan QR
        </button>
        <button
          onClick={() => setActiveTab('myqr')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'myqr' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
        >
          <QrCode size={18} />
          My QR Code
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 min-h-[400px] flex flex-col items-center justify-center">
        {activeTab === 'scan' ? (
          <div className="space-y-6 flex flex-col items-center w-full">
            <div className="relative w-64 h-64 border-2 border-dashed border-blue-400 rounded-3xl flex items-center justify-center bg-blue-50/50">
              <div className="absolute top-0 w-full h-1 bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse"></div>
              {/* <p className="text-blue-500 font-medium">Camera viewpoint</p> */}
              <QRScanner onScan={(data) => console.log(data)} />
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-blue-600 rounded-tl-xl"></div>
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-blue-600 rounded-tr-xl"></div>
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-blue-600 rounded-bl-xl"></div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-blue-600 rounded-br-xl"></div>
            </div>
            <p className="text-center text-gray-500 max-w-xs">
              Align the QR code within the frame to scan automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-6 flex flex-col items-center w-full">
            <MyQRCode size={200} qrString={StaticQrGenerator(qrData)} />
            <div className="text-center space-y-1">
              <h3 className="font-bold text-gray-900 text-lg">Alex Johnson</h3>
              <p className="text-gray-500 text-sm">@alexjs</p>
            </div>
            <Button label="Share QR Code" icon="pi pi-share-alt" className="p-button-outlined p-button-rounded" />
          </div>
        )}
      </div>


      {/* Quick Pay / Recent Contacts */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Other Payment Methods</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm text-left">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full">
              <Smartphone size={20} />
            </div>
            <div>
              <p className="font-medium text-gray-900">Phone Number</p>
              <p className="text-xs text-gray-500">Pay to contacts</p>
            </div>
          </button>
          <button className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm text-left">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
              <History size={20} />
            </div>
            <div>
              <p className="font-medium text-gray-900">Bank Transfer</p>
              <p className="text-xs text-gray-500">To any local bank</p>
            </div>
          </button>
        </div>
      </div>
    </div >
  );
}
