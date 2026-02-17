import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    ShieldCheck, Phone, FileText, Download, LogOut,
    User, MapPin, ChevronRight, Lock
} from 'lucide-react';

const CustomerSettings = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) navigate('/');
    }, [user, navigate]);

    if (!user) return null;

    const selectedPlan = user.selectedPlan ? JSON.parse(user.selectedPlan) : null;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 font-sans">
            <div className="max-w-5xl mx-auto">

                {/* Header - Simple & Secure */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-wide">
                                <Lock size={12} /> Secure Dashboard
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
                            Welcome, <span className="text-lik-green">{user.name}</span>
                        </h1>
                        <p className="text-gray-500 text-lg mt-1">
                            Member ID: <span className="font-mono font-bold text-gray-700">LIK-{Math.floor(Math.random() * 10000)}</span>
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors text-lg"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Key Status Cards - High Contrast */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-lik-green-dark text-white p-6 rounded-2xl shadow-md border-l-8 border-lik-gold relative overflow-hidden">
                                <ShieldCheck size={48} className="absolute right-4 top-4 text-white/10" />
                                <p className="text-green-100 font-medium uppercase tracking-wide text-sm mb-1">Total Life Cover</p>
                                <h3 className="text-4xl font-bold">₹{selectedPlan ? (selectedPlan.price.includes('L') ? '50 Lakhs' : '1 Crore') : '0'}</h3>
                                <p className="mt-2 flex items-center gap-2 text-sm text-green-200 bg-white/10 w-fit px-3 py-1 rounded-lg">
                                    <ShieldCheck size={14} /> Active & Secure
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
                                <p className="text-gray-500 font-bold uppercase tracking-wide text-xs mb-2">Next Premium Due</p>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1">{selectedPlan?.price || '₹0'}</h3>
                                {selectedPlan && (
                                    <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-bold px-3 py-1 rounded-lg">
                                        Due in 25 Days
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Your Policy Section */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <FileText className="text-lik-green" /> Your Active Policy
                                </h2>
                                {selectedPlan ? (
                                    <span className="bg-green-100 text-green-800 font-bold px-4 py-1.5 rounded-full text-sm flex items-center gap-1">
                                        <ShieldCheck size={16} /> ACTIVE
                                    </span>
                                ) : (
                                    <span className="bg-gray-100 text-gray-500 font-bold px-3 py-1 rounded-full text-xs">NO POLICY</span>
                                )}
                            </div>

                            {selectedPlan ? (
                                <div className="p-6 md:p-8">
                                    <div className="mb-8">
                                        <h3 className="text-2xl font-bold text-lik-green-dark mb-2">{selectedPlan.name}</h3>
                                        <p className="text-gray-600 text-lg">Comprehensive protection for your family.</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-blue-50/50 p-6 rounded-xl border border-blue-100">
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase font-bold mb-1">Premium Amount</p>
                                            <p className="text-xl font-bold text-gray-900">{selectedPlan.price}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase font-bold mb-1">Payment Frequency</p>
                                            <p className="text-xl font-bold text-gray-900">{selectedPlan.period}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase font-bold mb-1">Policy Number</p>
                                            <p className="text-xl font-bold text-gray-900 font-mono">LIK-8829-2024</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500 uppercase font-bold mb-1">Nominee</p>
                                            <p className="text-xl font-bold text-gray-900">Registered</p>
                                        </div>
                                    </div>

                                    <button className="w-full bg-lik-green text-white text-xl font-bold py-4 rounded-xl hover:bg-lik-green-dark transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3">
                                        Pay Premium Now <ChevronRight />
                                    </button>
                                </div>
                            ) : (
                                <div className="p-10 text-center">
                                    <p className="text-gray-500 text-lg mb-6">No active policies found. Secure your future today.</p>
                                    <button
                                        onClick={() => navigate('/packages')}
                                        className="px-8 py-3 bg-lik-gold text-lik-green-dark text-lg font-bold rounded-xl hover:shadow-lg transition-all"
                                    >
                                        View Insurance Plans
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar - Quick Actions & Profile */}
                    <div className="space-y-6">

                        {/* Profile Card - Clear & Simple */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">My Profile</h3>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-lik-green text-white rounded-full flex items-center justify-center text-3xl font-bold">
                                    {user.name?.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-xl text-gray-900">{user.name}</p>
                                    <p className="text-sm text-gray-500">Policy Holder</p>
                                </div>
                            </div>

                            <div className="space-y-4 text-base">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-bold uppercase">Mobile Number</p>
                                        <p className="font-bold text-gray-900 font-mono tracking-wide">+91 {user.mobile}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-bold uppercase">City</p>
                                        <p className="font-bold text-gray-900">{user.city || 'Not Updated'}</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/customer-profile')}
                                className="w-full mt-6 py-2 border-2 border-lik-green text-lik-green font-bold rounded-xl hover:bg-lik-green hover:text-white transition-colors"
                            >
                                Edit Details
                            </button>
                        </div>

                        {/* Quick Actions - Large Buttons */}
                        <div className="grid grid-cols-1 gap-3">
                            <button className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-lik-gold hover:shadow-md transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="bg-blue-50 text-blue-600 p-2 rounded-lg group-hover:bg-blue-100">
                                        <FileText size={24} />
                                    </div>
                                    <span className="font-bold text-gray-800 text-lg">File a Claim</span>
                                </div>
                                <ChevronRight className="text-gray-300 group-hover:text-lik-gold" />
                            </button>

                            <button
                                onClick={() => navigate('/customer-documents')}
                                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:border-lik-gold hover:shadow-md transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="bg-purple-50 text-purple-600 p-2 rounded-lg group-hover:bg-purple-100">
                                        <Download size={24} />
                                    </div>
                                    <span className="font-bold text-gray-800 text-lg">My Documents</span>
                                </div>
                                <ChevronRight className="text-gray-300 group-hover:text-lik-gold" />
                            </button>
                        </div>

                        {/* Help Section - Prominent */}
                        <div className="bg-lik-green text-white p-6 rounded-2xl shadow-lg">
                            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                <Phone size={24} className="text-lik-gold animate-pulse" /> Need Help?
                            </h3>
                            <p className="text-green-100 mb-4 text-sm">Call our support team anytime.</p>

                            <div className="space-y-3">
                                <a href="tel:8870324290" className="block bg-white/10 p-3 rounded-xl border border-white/20 hover:bg-white/20 transition-colors">
                                    <p className="text-xs text-green-200 uppercase font-bold mb-1">Customer Care</p>
                                    <p className="text-2xl font-bold tracking-wider font-mono">88703 24290</p>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerSettings;
