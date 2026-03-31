import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ArrowUpRight, ArrowDownLeft, QrCode, Plus, Bell } from 'lucide-react';

export function DashboardPage() {
  const transactions = [
    { id: '1', type: 'received', amount: 1500.00, name: 'Salary', date: 'Oct 24, 2026', status: 'Completed' },
    { id: '2', type: 'sent', amount: 45.99, name: 'Netflix', date: 'Oct 22, 2026', status: 'Completed' },
    { id: '3', type: 'sent', amount: 120.00, name: 'Grocery Store', date: 'Oct 20, 2026', status: 'Completed' },
    { id: '4', type: 'received', amount: 50.00, name: 'John Doe', date: 'Oct 19, 2026', status: 'Pending' },
  ];

  const amountTemplate = (rowData: any) => {
    const isSent = rowData.type === 'sent';
    return (
      <span className={`font-semibold ${isSent ? 'text-red-600' : 'text-green-600'}`}>
        {isSent ? '-' : '+'}${rowData.amount.toFixed(2)}
      </span>
    );
  };

  const statusTemplate = (rowData: any) => {
    const isCompleted = rowData.status === 'Completed';
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
        {rowData.status}
      </span>
    );
  };

  const nameTemplate = (rowData: any) => {
    const isSent = rowData.type === 'sent';
    return (
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${isSent ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
          {isSent ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
        </div>
        <span className="font-medium text-gray-900">{rowData.name}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Alex 👋</h1>
          <p className="text-gray-500">Here's your financial overview</p>
        </div>
        <button className="p-2 bg-white border rounded-full hover:bg-gray-50 transition-colors relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-blue-400 opacity-20 blur-2xl"></div>
        
        <div className="relative z-10">
          <p className="text-blue-100 font-medium mb-1">Total Balance</p>
          <h2 className="text-5xl font-bold tracking-tight">$12,450.00</h2>
          <p className="text-blue-200 text-sm mt-2">+2.5% from last month</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {[ 
          { label: 'Send', icon: <ArrowUpRight size={24} />, bg: 'bg-blue-50', text: 'text-blue-600' },
          { label: 'Receive', icon: <ArrowDownLeft size={24} />, bg: 'bg-green-50', text: 'text-green-600' },
          { label: 'Scan QR', icon: <QrCode size={24} />, bg: 'bg-purple-50', text: 'text-purple-600' },
          { label: 'Top Up', icon: <Plus size={24} />, bg: 'bg-orange-50', text: 'text-orange-600' },
        ].map((action, i) => (
          <button key={i} className="flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
            <div className={`p-4 rounded-full ${action.bg} ${action.text}`}>
              {action.icon}
            </div>
            <span className="text-sm font-medium text-gray-700">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
          <Button label="View All" link className="text-blue-600 p-0 hover:underline" />
        </div>
        <DataTable value={transactions} stripedRows className="text-sm p-datatable-sm">
          <Column field="name" header="Transaction" body={nameTemplate}></Column>
          <Column field="date" header="Date" className="text-gray-500 hidden md:table-cell"></Column>
          <Column field="status" header="Status" body={statusTemplate} className="hidden sm:table-cell"></Column>
          <Column field="amount" header="Amount" body={amountTemplate} align="right"></Column>
        </DataTable>
      </div>
    </div>
  );
}
