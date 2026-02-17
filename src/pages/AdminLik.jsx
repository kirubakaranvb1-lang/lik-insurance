import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Search, User, Phone, Calendar, Clock, Download } from 'lucide-react';

const AdminLik = () => {
    const { allUsers } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = allUsers.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.mobile?.includes(searchTerm)
    );

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatTime = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="min-h-screen bg-lik-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="bg-gradient-to-r from-lik-green-dark to-lik-emerald rounded-3xl p-8 shadow-xl border border-lik-gold/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-lik-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                        <div className="flex items-center gap-6">
                            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-lik-gold/30 shadow-inner">
                                <Shield className="text-lik-gold w-10 h-10" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-display font-bold text-white tracking-tight">Admin LIK Dashboard</h1>
                                <p className="text-lik-gold-light/80 mt-2 font-medium">Monitor active users and login history</p>
                            </div>
                        </div>

                        <div className="bg-white/10 px-6 py-3 rounded-xl border border-white/10 backdrop-blur-sm">
                            <p className="text-xs text-lik-gold-light uppercase tracking-wider font-semibold mb-1">Total Users</p>
                            <p className="text-3xl font-bold text-white">{allUsers.length}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    {/* Toolbar */}
                    <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50/50">
                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-lik-green transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name or mobile..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-lik-gold/50 focus:border-lik-gold outline-none transition-all"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-lik-white text-lik-green-dark rounded-lg hover:bg-lik-green/10 font-medium transition-colors border border-lik-green/10">
                            <Download size={18} />
                            Export Data
                        </button>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-lik-green/5 border-b border-lik-green/10">
                                    <th className="p-6 text-xs font-bold text-lik-green-dark uppercase tracking-wider">User Details</th>
                                    <th className="p-6 text-xs font-bold text-lik-green-dark uppercase tracking-wider">Mobile Number</th>
                                    <th className="p-6 text-xs font-bold text-lik-green-dark uppercase tracking-wider">Last Login</th>
                                    <th className="p-6 text-xs font-bold text-lik-green-dark uppercase tracking-wider text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user, index) => (
                                        <tr key={index} className="hover:bg-gray-50 transition-colors group">
                                            <td className="p-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-lik-gold/10 flex items-center justify-center text-lik-green-dark font-bold border border-lik-gold/20">
                                                        {user.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900 group-hover:text-lik-green transition-colors">
                                                            {user.name || 'Guest User'}
                                                        </p>
                                                        <p className="text-xs text-gray-500">ID: LIK-{Math.floor(Math.random() * 10000)}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                    <Phone size={16} className="text-lik-gold-premium" />
                                                    {user.mobile}
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-sm text-gray-900 font-medium">
                                                        <Calendar size={14} className="text-gray-400" />
                                                        {formatDate(user.lastLogin || user.loginTime)}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                                        <Clock size={14} className="text-gray-400" />
                                                        {formatTime(user.lastLogin || user.loginTime)}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6 text-center">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>
                                                    Active
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="p-12 text-center text-gray-500">
                                            <div className="flex flex-col items-center gap-3">
                                                <Search size={48} className="text-gray-200" />
                                                <p className="font-medium">No users found</p>
                                                <p className="text-sm">Try adjusting your search terms</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLik;
