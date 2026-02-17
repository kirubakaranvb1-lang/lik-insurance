import React, { useState } from 'react';
import {
    Shield, Users, Lock, Database, Save, Plus, Trash2, Check, AlertTriangle,
    RefreshCw, Server, Globe, Bell
} from 'lucide-react';

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('accounts');

    // Mock Data for Admin Accounts
    const [admins, setAdmins] = useState([
        { id: 1, name: 'Kiruba Karan', email: 'kiruba@lik.com', role: 'Super Admin', status: 'Active', lastLogin: '2 mins ago' },
        { id: 2, name: 'Kishor Kumar', email: 'kishor@lik.com', role: 'Admin', status: 'Active', lastLogin: '1 hour ago' },
        { id: 3, name: 'Support Team', email: 'support@lik.com', role: 'Moderator', status: 'Active', lastLogin: '5 hours ago' },
    ]);

    const tabs = [
        { id: 'accounts', label: 'Admin Accounts', icon: Users },
        { id: 'permissions', label: 'Roles & Permissions', icon: Shield },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'system', label: 'System', icon: Server },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Settings</h1>
                <p className="text-gray-500">Manage admin access, system preferences, and security protocols.</p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 flex overflow-x-auto">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${activeTab === tab.id
                                ? 'bg-lik-green text-white shadow-md'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[500px]">

                {/* Admin Accounts Tab */}
                {activeTab === 'accounts' && (
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900 border-l-4 border-lik-gold pl-3">Manage Administrators</h3>
                            <button className="flex items-center gap-2 bg-lik-green-dark text-white px-4 py-2 rounded-lg font-medium hover:bg-lik-emerald transition-colors">
                                <Plus size={18} /> Add New Admin
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Admin User</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Role</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Last Login</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {admins.map(admin => (
                                        <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-lik-gold/20 flex items-center justify-center text-lik-green-dark font-bold text-xs">
                                                        {admin.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{admin.name}</p>
                                                        <p className="text-xs text-gray-500">{admin.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-md text-xs font-medium ${admin.role === 'Super Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {admin.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                    <span className="text-sm text-gray-600">Active</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{admin.lastLogin}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Permissions Tab */}
                {activeTab === 'permissions' && (
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-lik-gold pl-3 mb-6">Role Permissions</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {['Super Admin', 'Admin', 'Moderator', 'Support Agent'].map(role => (
                                <div key={role} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <h4 className="font-bold text-gray-800">{role}</h4>
                                        <Shield className="text-lik-green text-opacity-50" size={20} />
                                    </div>
                                    <ul className="space-y-2 mb-4">
                                        <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> View Dashboard</li>
                                        <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> Manage Customers</li>
                                        {role === 'Super Admin' && (
                                            <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={14} className="text-green-500" /> System Settings</li>
                                        )}
                                    </ul>
                                    <button className="w-full py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700">Edit Permissions</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                    <div className="p-6 max-w-3xl">
                        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-lik-gold pl-3 mb-6">Security Settings</h3>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white rounded-lg border border-gray-200">
                                        <Lock className="text-lik-green" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Two-Factor Authentication (2FA)</h4>
                                        <p className="text-sm text-gray-500">Require 2FA for all admin accounts.</p>
                                    </div>
                                </div>
                                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer bg-lik-green">
                                    <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-6"></span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white rounded-lg border border-gray-200">
                                        <AlertTriangle className="text-orange-500" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Login Alerts</h4>
                                        <p className="text-sm text-gray-500">Notify via email for unrecognized login attempts.</p>
                                    </div>
                                </div>
                                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer bg-lik-green">
                                    <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform transform translate-x-6"></span>
                                </div>
                            </div>

                            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                                <h4 className="font-bold text-gray-900 mb-4">Password Policy</h4>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 text-sm text-gray-700">
                                        <input type="checkbox" checked className="w-4 h-4 text-lik-green rounded focus:ring-lik-green" readOnly />
                                        Minimum 12 characters
                                    </label>
                                    <label className="flex items-center gap-3 text-sm text-gray-700">
                                        <input type="checkbox" checked className="w-4 h-4 text-lik-green rounded focus:ring-lik-green" readOnly />
                                        Require special characters (!@#)
                                    </label>
                                    <label className="flex items-center gap-3 text-sm text-gray-700">
                                        <input type="checkbox" checked className="w-4 h-4 text-lik-green rounded focus:ring-lik-green" readOnly />
                                        Force reset every 90 days
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* System Tab */}
                {activeTab === 'system' && (
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 border-l-4 border-lik-gold pl-3 mb-6">System Status & Backup</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="p-4 border border-gray-200 rounded-xl bg-gray-50">
                                <div className="flex items-center gap-3 mb-2">
                                    <Database className="text-blue-500" size={20} />
                                    <h5 className="font-bold text-gray-700">Database Size</h5>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">2.4 GB</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-xl bg-gray-50">
                                <div className="flex items-center gap-3 mb-2">
                                    <Globe className="text-green-500" size={20} />
                                    <h5 className="font-bold text-gray-700">System Status</h5>
                                </div>
                                <p className="text-2xl font-bold text-green-600">Operational</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-xl bg-gray-50">
                                <div className="flex items-center gap-3 mb-2">
                                    <Bell className="text-yellow-500" size={20} />
                                    <h5 className="font-bold text-gray-700">Pending Notifications</h5>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">0</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex items-center gap-2 px-6 py-3 bg-lik-green-dark text-white rounded-xl shadow hover:bg-lik-emerald transition-colors">
                                <Save size={18} /> Backup Database Now
                            </button>
                            <button className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                                <RefreshCw size={18} /> Clear System Cache
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminSettings;
