import React, { useState } from 'react';
import {
    ShieldAlert, Search, Filter, CheckCircle,
    XCircle, Eye, AlertTriangle, FileText, Calendar
} from 'lucide-react';

const AdminClaims = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Mock Claims Data
    const [claims, setClaims] = useState([
        {
            id: "CLM-2024-001",
            policyHolder: "Ramesh Gupta",
            policy: "Family Health Guard",
            amount: "₹45,000",
            date: "2024-02-10",
            status: "Pending",
            reason: "Hospitalization - Dengue"
        },
        {
            id: "CLM-2024-002",
            policyHolder: "Anita Desai",
            policy: "Annual Secure",
            amount: "₹1,20,000",
            date: "2024-02-08",
            status: "Approved",
            reason: "Critical Illness Diagnosis"
        },
        {
            id: "CLM-2024-003",
            policyHolder: "Vikram Singh",
            policy: "Monthly Shield",
            amount: "₹2,50,000",
            date: "2024-02-05",
            status: "Rejected",
            reason: "Policy Lapsed"
        },
        {
            id: "CLM-2024-004",
            policyHolder: "Sarah Khan",
            policy: "Travel Protect",
            amount: "₹15,000",
            date: "2024-02-12",
            status: "Pending",
            reason: "Flight Cancellation"
        },
    ]);

    const handleAction = (id, newStatus) => {
        if (window.confirm(`Are you sure you want to mark this claim as ${newStatus}?`)) {
            setClaims(claims.map(c => c.id === id ? { ...c, status: newStatus } : c));
        }
    };

    const filteredClaims = claims.filter(claim =>
        (statusFilter === 'All' || claim.status === statusFilter) &&
        (claim.policyHolder.toLowerCase().includes(searchTerm.toLowerCase()) ||
            claim.id.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Claims Processing</h1>
                    <p className="text-gray-500">Adjudicate and manage customer insurance claims.</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-orange-500 text-sm font-medium uppercase tracking-wider">Pending Review</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{claims.filter(c => c.status === 'Pending').length}</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-full">
                        <AlertTriangle className="text-orange-500" size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-green-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-green-600 text-sm font-medium uppercase tracking-wider">Approved</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{claims.filter(c => c.status === 'Approved').length}</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full">
                        <CheckCircle className="text-green-600" size={24} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100 flex items-center justify-between">
                    <div>
                        <h3 className="text-red-500 text-sm font-medium uppercase tracking-wider">Rejected</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">{claims.filter(c => c.status === 'Rejected').length}</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-full">
                        <XCircle className="text-red-500" size={24} />
                    </div>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by ID or Name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green outline-none transition-all"
                    />
                </div>
                <div className="flex gap-2">
                    {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === status
                                    ? 'bg-lik-green text-white shadow-md'
                                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Claims List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Claim ID</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Policy Holder</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Reason</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredClaims.map((claim) => (
                                <tr key={claim.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm text-gray-600 font-medium">{claim.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{claim.policyHolder}</div>
                                        <div className="text-xs text-lik-green">{claim.policy}</div>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-900">{claim.amount}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} /> {claim.date}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-xs">{claim.reason}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                            ${claim.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                                claim.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                    'bg-orange-100 text-orange-800'}`}>
                                            {claim.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                                                <Eye size={18} />
                                            </button>

                                            {claim.status === 'Pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleAction(claim.id, 'Approved')}
                                                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="Approve">
                                                        <CheckCircle size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(claim.id, 'Rejected')}
                                                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Reject">
                                                        <XCircle size={18} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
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

export default AdminClaims;
