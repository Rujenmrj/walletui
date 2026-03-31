import { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode } from 'primereact/api';
import { Search, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export function TransactionHistoryPage() {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    status: { value: null, matchMode: FilterMatchMode.EQUALS }
  });
  const [globalFilterValue, setGlobalFilterValue] = useState('');

  const transactions = [
    { id: 'TXN-001', type: 'received', amount: 1500.00, name: 'Google Salary', date: '2026-10-24 09:00', status: 'Completed', category: 'Income' },
    { id: 'TXN-002', type: 'sent', amount: 45.99, name: 'Netflix Subscription', date: '2026-10-22 14:30', status: 'Completed', category: 'Entertainment' },
    { id: 'TXN-003', type: 'sent', amount: 120.00, name: 'Whole Foods Market', date: '2026-10-20 18:45', status: 'Completed', category: 'Groceries' },
    { id: 'TXN-004', type: 'received', amount: 50.00, name: 'John Doe', date: '2026-10-19 11:20', status: 'Pending', category: 'Transfer' },
    { id: 'TXN-005', type: 'sent', amount: 800.00, name: 'Rent Payment', date: '2026-10-01 08:00', status: 'Completed', category: 'Housing' },
    { id: 'TXN-006', type: 'sent', amount: 12.50, name: 'Starbucks', date: '2026-09-28 08:15', status: 'Completed', category: 'Food' },
    { id: 'TXN-007', type: 'received', amount: 200.00, name: 'Refund - Amazon', date: '2026-09-25 16:10', status: 'Completed', category: 'Shopping' },
    { id: 'TXN-008', type: 'sent', amount: 65.00, name: 'Uber Rides', date: '2026-09-20 22:30', status: 'Failed', category: 'Transport' },
  ];

  const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    let _filters = { ...filters };
    _filters['global'].value = value as any;
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const header = (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 py-2">
      <div className="relative w-full md:w-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <InputText 
          value={globalFilterValue} 
          onChange={onGlobalFilterChange} 
          placeholder="Search transactions..." 
          className="pl-10 w-full md:w-80 rounded-xl border-gray-200 focus:ring-blue-500 py-2"
        />
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium text-sm border border-blue-100 w-full md:w-auto justify-center">
        <Download size={16} />
        Export CSV
      </button>
    </div>
  );

  const amountTemplate = (rowData: any) => {
    const isSent = rowData.type === 'sent';
    return (
      <span className={`font-semibold ${isSent ? 'text-gray-900' : 'text-green-600'}`}>
        {isSent ? '-' : '+'}${rowData.amount.toFixed(2)}
      </span>
    );
  };

  const statusTemplate = (rowData: any) => {
    const isCompleted = rowData.status === 'Completed';
    const isPending = rowData.status === 'Pending';
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
        isCompleted ? 'bg-green-100 text-green-700' : 
        isPending ? 'bg-yellow-100 text-yellow-700' : 
        'bg-red-100 text-red-700'
      }`}>
        {rowData.status}
      </span>
    );
  };

  const nameTemplate = (rowData: any) => {
    const isSent = rowData.type === 'sent';
    return (
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${isSent ? 'bg-gray-100 text-gray-600' : 'bg-green-50 text-green-600'}`}>
          {isSent ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
        </div>
        <div>
          <p className="font-bold text-gray-900">{rowData.name}</p>
          <p className="text-xs text-gray-500">{rowData.category}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
        <p className="text-gray-500 mt-1">View and manage your transaction history</p>
      </div>

      <div className="bg-white border text-gray-800 rounded-2xl shadow-sm flex-1 overflow-hidden flex flex-col">
        <DataTable 
          value={transactions} 
          paginator 
          rows={10} 
          dataKey="id" 
          filters={filters}
          filterDisplay="row" 
          globalFilterFields={['name', 'status', 'category', 'amount']}
          header={header} 
          emptyMessage="No transactions found."
          className="p-datatable-sm flex-1"
          rowHover
          stripedRows
        >
          <Column field="id" header="ID" className="hidden md:table-cell text-xs text-gray-400"></Column>
          <Column field="name" header="Details" body={nameTemplate} style={{ minWidth: '14rem' }}></Column>
          <Column field="date" header="Date" sortable className="text-gray-500"></Column>
          <Column field="status" header="Status" body={statusTemplate} sortable></Column>
          <Column field="amount" header="Amount" body={amountTemplate} sortable align="right"></Column>
        </DataTable>
      </div>
    </div>
  );
}
