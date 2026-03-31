import { Button } from 'primereact/button';
import { User, ShieldCheck, Settings, CreditCard, HelpCircle, LogOut, ChevronRight, CheckCircle2 } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in mt-4 fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-50 rounded-full opacity-50"></div>
        <div className="absolute -right-4 top-16 w-16 h-16 bg-blue-100 rounded-full opacity-50"></div>

        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 text-blue-700 rounded-full flex items-center justify-center font-bold text-3xl shadow-md border-4 border-white">
            AJ
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-1.5 border-2 border-white shadow-sm" title="KYC Verified">
            <CheckCircle2 size={16} />
          </div>
        </div>
        
        <div className="text-center md:text-left z-10">
          <h2 className="text-2xl font-bold text-gray-900">Alex Johnson</h2>
          <p className="text-gray-500 mb-2">@alexjs • alex.j@example.com</p>
          <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
            <ShieldCheck size={14} />
            KYC Verified Level 2
          </div>
        </div>
        
        <div className="md:ml-auto w-full md:w-auto z-10">
          <Button label="Edit Profile" onClick={() => {}} className="w-full md:w-auto p-button-outlined rounded-xl" />
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Account */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Account</h3>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[ 
              { icon: <User />, label: 'Personal Information', desc: 'Manage your details' },
              { icon: <CreditCard />, label: 'Payment Methods', desc: 'Cards and bank accounts' },
              { icon: <ShieldCheck />, label: 'Security & Privacy', desc: 'Password and 2FA' },
            ].map((item, idx, arr) => (
              <button 
                key={item.label} 
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left ${
                  idx !== arr.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="text-gray-400">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>

        {/* Preferences */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Preferences</h3>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[ 
              { icon: <Settings />, label: 'App Settings', desc: 'Language, theme, notifications' },
              { icon: <HelpCircle />, label: 'Help & Support', desc: 'FAQ and contact us' },
            ].map((item, idx, arr) => (
              <button 
                key={item.label} 
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left ${
                  idx !== arr.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="text-gray-400">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logout Action */}
      <div className="pt-4 pb-8">
        <button className="w-full flex items-center justify-center gap-2 p-4 text-red-600 bg-red-50 hover:bg-red-100 rounded-2xl font-bold transition-colors">
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </div>
  );
}
