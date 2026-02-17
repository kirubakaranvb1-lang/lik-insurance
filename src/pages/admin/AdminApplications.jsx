import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    Search, Filter, CheckCircle, XCircle, Clock, Eye,
    MoreHorizontal, ArrowUpRight, Download, FileText, RefreshCcw
} from 'lucide-react';

const AdminApplications = () => {
    const { allUsers, updateProfile } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const refreshData = () => {
        // Force refresh from localStorage for latest data
        const savedUsers = localStorage.getItem('_lik_all_users');
        if (savedUsers) {
            // This is a hack because AuthContext usually controls this.
            // Ideally we should call a method from AuthContext.
            // But to ensure "fast backend" feel, we'll read direct.
            // Actually, better to just rely on context but maybe force a state update if needed.
            // For now, let's just make sure the UI updates by toggling a trigger or rely on context updates being correct.
            setRefreshTrigger(prev => prev + 1);
        }
    };

    // Recalculate applications whenever allUsers changes or refresh is triggered
    const applications = allUsers.filter(user =>
        (user.selectedPlan || user.planStatus) &&
        (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.mobile.includes(searchTerm)) &&
        (filterStatus === 'all' || user.planStatus === filterStatus)
    ).map(user => ({
        ...user,
        planDetails: user.selectedPlan ? JSON.parse(user.selectedPlan) : null
    }));

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
                    <p className="text-gray-500">Manage and review incoming insurance applications.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={refreshData}
                        className="p-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
                        title="Refresh Data"
                    >
                        <RefreshCcw size={18} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                        <Download size={18} />
                        <span className="hidden sm:inline">Export</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-lik-green text-white rounded-lg hover:bg-lik-green-dark transition-colors shadow-lg">
                        <ArrowUpRight size={18} />
                        <span>New Application</span>
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Total Applications</p>
                        <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
                    </div>
                    <div className="bg-blue-50 p-2 rounded-lg"><FileText size={20} className="text-blue-500" /></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Pending Review</p>
                        <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.planStatus === 'Pending Application').length}</p>
                    </div>
                    <div className="bg-yellow-50 p-2 rounded-lg"><Clock size={20} className="text-yellow-500" /></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Approved</p>
                        <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.planStatus === 'Approved').length}</p>
                    </div>
                    <div className="bg-green-50 p-2 rounded-lg"><CheckCircle size={20} className="text-green-500" /></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Rejected</p>
                        <p className="text-2xl font-bold text-gray-900">{applications.filter(a => a.planStatus === 'Rejected').length}</p>
                    </div>
                    <div className="bg-red-50 p-2 rounded-lg"><XCircle size={20} className="text-red-500" /></div>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, mobile..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green outline-none transition-all"
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-lik-green cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="Pending Application">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            {/* Applications Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applicant</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Plan Details</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applied Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {applications.length > 0 ? (
                                applications.map((app, index) => (
                                    <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 rounded-full bg-lik-gold/20 flex items-center justify-center text-lik-gold font-bold mr-3">
                                                    {app.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900">{app.name}</p>
                                                    <p className="text-xs text-gray-500">{app.mobile}</p>
                                                    <p className="text-xs text-gray-400">{app.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {app.planDetails ? (
                                                <div>
                                                    <p className="font-medium text-lik-green-dark">{app.planDetails.name}</p>
                                                    <p className="text-xs text-gray-500">{app.planDetails.price} {app.planDetails.period}</p>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 italic">No Plan Selected</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600">
                                                {new Date().toLocaleDateString()} {/* Mock date */}
                                            </p>
                                            <p className="text-xs text-gray-400">10:42 AM</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                                ${app.planStatus === 'Approved' ? 'bg-green-100 text-green-800' :
                                                    app.planStatus === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'}`}>
                                                {app.planStatus || 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleStatusChange(app.mobile, 'Approved')}
                                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="Approve">
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleStatusChange(app.mobile, 'Rejected')}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Reject">
                                                    <XCircle size={18} />
                                                </button>
                                                <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                                                    <Eye size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <FileText size={48} className="text-gray-200 mb-4" />
                                            <p className="text-lg font-medium text-gray-900">No applications found</p>
                                            <p className="text-sm text-gray-400">Wait for customers to apply for plans.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Pagination (Mock) */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                    <p className="text-sm text-gray-600">Showing <span className="font-medium">{applications.length}</span> results</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-300 rounded-md bg-white text-sm disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-300 rounded-md bg-white text-sm disabled:opacity-50" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminApplications;
