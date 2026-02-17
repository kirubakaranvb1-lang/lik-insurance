import React, { useState } from 'react';
import {
    FileText, Plus, Search, MoreVertical, Shield,
    Edit, Trash2, CheckCircle, XCircle
} from 'lucide-react';

const AdminPolicies = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Data mimicking the plans in Packages.jsx + some extras
    const [policies, setPolicies] = useState([
        {
            id: 1,
            name: "Monthly Shield",
            type: "Life",
            premium: "₹1,499",
            frequency: "Monthly",
            coverage: "Basic Life Cover",
            active: true,
            customers: 124
        },
        {
            id: 2,
            name: "Annual Secure",
            type: "Life",
            premium: "₹15,999",
            frequency: "Yearly",
            coverage: "2x Life Cover + Critical Illness",
            active: true,
            customers: 856
        },
        {
            id: 3,
            name: "Lifetime Legacy",
            type: "Endowment",
            premium: "₹25 Lakhs",
            frequency: "One-time",
            coverage: "Whole Life + Return of Premium",
            active: true,
            customers: 42
        },
        {
            id: 4,
            name: "Family Health Guard",
            type: "Health",
            premium: "₹8,999",
            frequency: "Yearly",
            coverage: "Family Floater 5L",
            active: false,
            customers: 0
        },
    ]);

    const handleToggleStatus = (id) => {
        setPolicies(policies.map(p =>
            p.id === id ? { ...p, active: !p.active } : p
        ));
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this policy?')) {
            setPolicies(policies.filter(p => p.id !== id));
        }
    };

    const filteredPolicies = policies.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Insurance Plans</h1>
                    <p className="text-gray-500">Manage available policies and coverage details.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-lik-green text-white rounded-lg hover:bg-lik-green-dark transition-colors shadow-lg">
                    <Plus size={18} />
                    <span>Create New Plan</span>
                </button>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search plans by name or type..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green outline-none transition-all"
                    />
                </div>
            </div>

            {/* Policies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPolicies.map((policy) => (
                    <div key={policy.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden group">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-lik-gold/10 rounded-lg">
                                    <Shield className="text-lik-gold" size={24} />
                                </div>
                                <div className="relative">
                                    <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-1">{policy.name}</h3>
                            <p className="text-sm text-gray-500 mb-4">{policy.type} Insurance</p>

                            <div className="flex justify-between items-end border-t border-gray-100 pt-4 mb-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-semibold">Premium</p>
                                    <p className="text-xl font-bold text-lik-green">{policy.premium}</p>
                                    <p className="text-xs text-gray-500">{policy.frequency}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 uppercase font-semibold">Active Customers</p>
                                    <p className="text-lg font-bold text-gray-900">{policy.customers}</p>
                                </div>
                            </div>

                            <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg mb-4 line-clamp-2">
                                {policy.coverage}
                            </p>

                            <div className="flex gap-2">
                                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 border border-gray-200">
                                    <Edit size={16} /> Edit
                                </button>
                                <button
                                    onClick={() => handleToggleStatus(policy.id)}
                                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border transition-colors ${policy.active
                                            ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                            : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                                        }`}
                                    title={policy.active ? "Deactivate" : "Activate"}
                                >
                                    {policy.active ? <CheckCircle size={18} /> : <XCircle size={18} />}
                                </button>
                                <button
                                    onClick={() => handleDelete(policy.id)}
                                    className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 border border-red-200"
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPolicies.length === 0 && (
                <div className="text-center py-12">
                    <FileText className="mx-auto h-12 w-12 text-gray-300" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No policies found</h3>
                    <p className="mt-1 text-sm text-gray-500">Try adjusting your search terms.</p>
                </div>
            )}
        </div>
    );
};

export default AdminPolicies;
