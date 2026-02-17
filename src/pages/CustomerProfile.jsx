import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    User, Mail, Phone, MapPin, Save, ArrowLeft, ShieldCheck,
    Loader2, AlertCircle, CheckCircle
} from 'lucide-react';

const CustomerProfile = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        address: '',
        city: '',
        pincode: '',
        nomineeName: '',
        nomineeRelation: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        // Initialize form with user data
        setFormData({
            name: user.name || '',
            email: user.email || '',
            mobile: user.mobile || '',
            address: user.address || '',
            city: user.city || '',
            pincode: user.pincode || '',
            nomineeName: user.nomineeName || '',
            nomineeRelation: user.nomineeRelation || ''
        });
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear success message when user edits
        if (message.type === 'success') setMessage({ type: '', text: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage({ type: '', text: '' });

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            const success = updateProfile(formData);

            if (success) {
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
            } else {
                setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An unexpected error occurred.' });
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 font-sans">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/customer-settings')}
                        className="p-2 hover:bg-white rounded-full transition-colors text-gray-500 hover:text-lik-green"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                        <p className="text-gray-500">Manage your personal information</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Security Banner */}
                    <div className="bg-green-50 px-6 py-3 border-b border-green-100 flex items-center gap-2 text-green-800 text-sm">
                        <ShieldCheck size={16} />
                        <span className="font-medium">Your personal data is encrypted and secure.</span>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 md:p-8">

                        {/* Avatar Section */}
                        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                            <div className="w-24 h-24 bg-lik-green text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-lg shadow-lik-green/20">
                                {user.name?.charAt(0)}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                                <p className="text-gray-500">Policy Holder</p>
                                <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    KYC Verified
                                </div>
                            </div>
                        </div>

                        {/* Personal Details */}
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <User size={20} className="text-lik-gold" /> Personal Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                <div className="relative">
                                    <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        name="mobile"
                                        value={formData.mobile}
                                        readOnly
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 bg-gray-50 text-gray-500 rounded-lg cursor-not-allowed"
                                    />
                                    <span className="absolute right-3 top-2.5 text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">VERIFIED</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-1">Cannot be changed online.</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address Details */}
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 pt-6 border-t border-gray-100">
                            <MapPin size={20} className="text-lik-gold" /> Address Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Residential Address</label>
                                <textarea
                                    name="address"
                                    rows="2"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                    placeholder="House No, Street, Area"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City / District</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    maxLength="6"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                />
                            </div>
                        </div>

                        {/* Nominee Details */}
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 pt-6 border-t border-gray-100">
                            <ShieldCheck size={20} className="text-lik-gold" /> Nominee Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nominee Name</label>
                                <input
                                    type="text"
                                    name="nomineeName"
                                    value={formData.nomineeName}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                                <select
                                    name="nomineeRelation"
                                    value={formData.nomineeRelation}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent outline-none transition-all"
                                >
                                    <option value="">Select Relationship</option>
                                    <option value="Spouse">Spouse</option>
                                    <option value="Parent">Parent</option>
                                    <option value="Child">Child</option>
                                    <option value="Sibling">Sibling</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Message Banner */}
                        {message.text && (
                            <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                }`}>
                                {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                                {message.text}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex justify-end pt-6 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={() => navigate('/customer-settings')}
                                className="px-6 py-2.5 text-gray-600 font-medium hover:bg-gray-50 rounded-lg transition-colors mr-4"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-8 py-2.5 bg-lik-green text-white font-bold rounded-lg shadow-lg hover:bg-lik-green-dark hover:shadow-xl transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" /> Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} /> Save Changes
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default CustomerProfile;
