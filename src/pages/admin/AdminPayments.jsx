import React, { useState } from 'react';
import {
    CreditCard, Download, Search, ArrowUpRight, ArrowDownLeft,
    Calendar, CheckCircle, Clock
} from 'lucide-react';

const AdminPayments = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Transaction Data
    const transactions = [
        { id: "TXN-78901", user: "Ramesh Gupta", amount: "₹1,499", status: "Success", date: "2024-02-14", method: "UPI", type: "Premium" },
        { id: "TXN-78902", user: "Anita Desai", amount: "₹15,999", status: "Success", date: "2024-02-13", method: "Credit Card", type: "Premium" },
        { id: "TXN-78903", user: "Vikram Singh", amount: "₹25,00,000", status: "Pending", date: "2024-02-13", method: "Bank Transfer", type: "Premium" },
        { id: "TXN-78904", user: "Sarah Khan", amount: "₹1,200", status: "Failed", date: "2024-02-12", method: "Debit Card", type: "Premium" },
        { id: "CLM-TXN-01", user: "Anita Desai", amount: "₹1,20,000", status: "Success", date: "2024-02-10", method: "Bank Transfer", type: "Claim Payout" },
    ];

    const filteredTransactions = transactions.filter(t =>
        t.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Payments & Transactions</h1>
                    <p className="text-gray-500">Monitor all financial activities.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                    <Download size={18} />
                    <span>Export Report</span>
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Total Revenue (Feb)</h3>
                    <p className="text-3xl font-bold text-lik-green">₹42.5 L</p>
                    <p className="text-xs text-green-600 flex items-center mt-2">
                        <ArrowUpRight size={14} className="mr-1" /> +12.5% from last month
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Claim Payouts</h3>
                    <p className="text-3xl font-bold text-gray-900">₹1.2 L</p>
                    <p className="text-xs text-gray-500 mt-2">Processed this month</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Pending Trans.</h3>
                    <p className="text-3xl font-bold text-orange-500">₹25.0 L</p>
                    <p className="text-xs text-orange-600 flex items-center mt-2">
                        <Clock size={14} className="mr-1" /> Requires Verification
                    </p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-200 bg-gray-50/50">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search transaction ID or user..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Details</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Type</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Invoice</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredTransactions.map((txn) => (
                                <tr key={txn.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${txn.type === 'Premium' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                                                {txn.type === 'Premium' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{txn.user}</p>
                                                <p className="text-xs text-gray-500 font-mono">{txn.id} • {txn.method}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-900">{txn.amount}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{txn.type}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} /> {txn.date}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium
                                            ${txn.status === 'Success' ? 'bg-green-100 text-green-800' :
                                                txn.status === 'Failed' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'}`}>
                                            {txn.status === 'Success' && <CheckCircle size={10} />}
                                            {txn.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-lik-green hover:underline text-sm font-medium">Download</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPayments;
