import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Search, ArrowRight } from 'lucide-react';

export function SendMoneyPage() {
  const [amount, setAmount] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState<any>(null);

  const recentContacts = [
    { id: 1, name: 'Sarah Connor', avatar: 'SC', handle: '@sconnor' },
    { id: 2, name: 'John Smith', avatar: 'JS', handle: '@jsmith' },
    { id: 3, name: 'Emma Wilson', avatar: 'EW', handle: '@emmaw' },
  ];

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-in mt-4 fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Send Money</h1>
        <p className="text-gray-500 mt-1">Fast, secure, and instant transfers</p>
      </div>

      {!selectedContact ? (
        <div className="space-y-6">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <InputText 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, @handle, or phone"
              className="w-full pl-12 py-4 border-2 border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 shadow-sm text-lg"
            />
          </div>

          {/* Recent Contacts */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Recent Contacts</h3>
            <div className="grid gap-3">
              {recentContacts.map(contact => (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all text-left"
                >
                  <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-lg">
                    {contact.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{contact.name}</h4>
                    <p className="text-sm text-gray-500">{contact.handle}</p>
                  </div>
                  <ArrowRight size={20} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Selected Contact Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-3xl border border-blue-100 flex items-center gap-4 relative overflow-hidden">
            <div className="w-16 h-16 bg-white text-blue-700 rounded-full flex items-center justify-center font-bold text-xl shadow-sm z-10">
              {selectedContact.avatar}
            </div>
            <div className="z-10">
              <p className="text-sm text-blue-600 font-medium mb-1">Sending to</p>
              <h2 className="text-2xl font-bold text-gray-900">{selectedContact.name}</h2>
              <p className="text-blue-600/70">{selectedContact.handle}</p>
            </div>
            <button 
              onClick={() => setSelectedContact(null)}
              className="absolute top-4 right-4 text-sm font-medium text-blue-600 hover:underline z-10"
            >
              Change
            </button>
          </div>

          {/* Amount Input */}
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-gray-500 font-medium">Enter Amount</p>
              <div className="mt-4 flex justify-center">
                <InputNumber 
                  value={amount} 
                  onValueChange={(e) => setAmount(e.value ?? null)} 
                  mode="currency" 
                  currency="USD" 
                  locale="en-US" 
                  className="w-full max-w-xs"
                  inputClassName="text-center text-5xl font-bold border-none shadow-none text-gray-900 bg-transparent focus:ring-0 p-0 placeholder-gray-300"
                  placeholder="$0.00"
                />
              </div>
            </div>
            <div className="flex justify-center gap-3 pt-4">
              {[50, 100, 200].map(val => (
                <button 
                  key={val} 
                  onClick={() => setAmount(val)}
                  className="px-6 py-2 rounded-full border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors"
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>

          {/* Note Input */}
          <div className="pt-4">
            <InputText 
              placeholder="Add a note (optional)"
              className="w-full p-4 border-2 border-gray-100 rounded-2xl bg-gray-50 hover:bg-white focus:bg-white transition-colors"
            />
          </div>

          {/* Action Buttons */}
          <Button 
            label="Send Now"
            icon="pi pi-send"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 border-none rounded-2xl font-bold text-lg text-white shadow-xl shadow-blue-600/20"
            disabled={!amount || amount <= 0}
          />
        </div>
      )}
    </div>
  );
}
