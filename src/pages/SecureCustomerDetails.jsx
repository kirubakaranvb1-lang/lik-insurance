import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
    Lock, Shield, Search, ArrowRight, UserCheck,
    Calendar, MapPin, Phone, Users, FileText
} from 'lucide-react';

const SecureCustomerDetails = () => {
    const { allUsers } = useAuth();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'kirubakishore2026') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Access Denied: Incorrect Security Credential');
            setPassword('');
        }
    };

    const filteredUsers = allUsers.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.mobile?.includes(searchTerm) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
                    <div className="text-center mb-8">
                        <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                            <Lock size={32} className="text-red-500" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-2">Restricted Access</h1>
                        <p className="text-gray-400 text-sm">
                            This area contains sensitive customer data.<br />Authorization is required.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Security Key</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-lik-gold focus:border-transparent outline-none transition-all"
                                placeholder="Enter access password"
                                autoFocus
                            />
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-lik-gold text-lik-green-dark font-bold py-3 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2"
                        >
                            <Shield size={18} /> Verify & Access
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 font-sans">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="bg-lik-green-dark text-white p-8 rounded-2xl shadow-lg mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-lik-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                                    <Lock size={10} /> Confidential
                                </span>
                                <span className="text-green-300 text-sm">Internal Use Only</span>
                            </div>
                            <h1 className="text-3xl font-bold mb-2">Customer Registry</h1>
                            <p className="text-green-200">Total Registered Users: <span className="text-white font-bold text-xl">{allUsers.length}</span></p>
                        </div>

                        <div className="w-full md:w-auto">
                            <div className="relative">
                                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by Name, Mobile..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full md:w-80 pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-green-200/50 focus:bg-white/20 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Contact Info</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Last Login</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user, index) => (
                                        <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-lik-green/10 text-lik-green rounded-full flex items-center justify-center font-bold">
                                                        {user.name?.charAt(0) || <UserCheck size={18} />}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900">{user.name || 'Guest User'}</p>
                                                        <p className="text-xs text-gray-500">ID: LIK-{Math.floor(Math.random() * 10000)}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="space-y-1">
                                                    <p className="flex items-center gap-2 text-sm text-gray-700">
                                                        <Phone size={14} className="text-gray-400" /> {user.mobile}
                                                    </p>
                                                    {user.email && (
                                                        <p className="flex items-center gap-2 text-sm text-gray-500">
                                                            <div className="w-3.5 h-3.5"><FileText size={14} /></div> {user.email}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.city ? (
                                                    <span className="flex items-center gap-1.5 text-sm text-gray-700">
                                                        <MapPin size={14} className="text-gray-400" /> {user.city}
                                                    </span>
                                                ) : (
                                                    <span className="text-sm text-gray-400 italic">Not updated</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Calendar size={14} className="text-gray-400" />
                                                    {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Just now'}
                                                </div>
                                                <span className="text-xs text-gray-400">
                                                    {user.lastLogin ? new Date(user.lastLogin).toLocaleTimeString() : ''}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                                    Active
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                            <Users size={48} className="mx-auto text-gray-300 mb-3" />
                                            <p>No customers found matching your search.</p>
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

export default SecureCustomerDetails;
