import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Check, User, Mail, MapPin, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { WhatsAppService } from '../utils/WhatsAppService';

const PlanApplication = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const selectedPlan = location.state?.plan;

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        age: user?.age || '',
        city: user?.city || '',
        mobile: user?.mobile || '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/');
        }
        if (!selectedPlan && !user?.selectedPlan) {
            // navigate('/packages'); 
            // Allow viewing if testing, but ideally redirect
        }
    }, [user, navigate, selectedPlan]);

    const activePlan = selectedPlan || (user?.selectedPlan ? JSON.parse(user.selectedPlan) : null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Update user profile with new details
        updateProfile({
            ...formData,
            selectedPlan: JSON.stringify(activePlan),
            planStatus: 'Pending Application'
        });

        // Notify Admins
        const message = `*New Plan Application Submitted*\n\n` +
            `*Plan:* ${activePlan?.name || 'N/A'} (${activePlan?.price})\n\n` +
            `*Applicant Details:*\n` +
            `Name: ${formData.name}\n` +
            `Mobile: ${formData.mobile}\n` +
            `Email: ${formData.email}\n` +
            `Age: ${formData.age}\n` +
            `City: ${formData.city}\n\n` +
            `Please review in Admin Dashboard.`;

        // Simulate Notification (In real app, backend would handle this)
        WhatsAppService.notifyAdmins({ ...formData, name: formData.name });

        // Open WhatsApp for the first admin to ensure delivery (User requirement)
        const adminNumber = "8870324290";
        setTimeout(() => {
            window.open(`https://wa.me/91${adminNumber}?text=${encodeURIComponent(message)}`, '_blank');
        }, 1000);

        setTimeout(() => {
            setIsSubmitting(false);
            alert("Application Submitted Successfully! You can track your status in the Dashboard.");
            navigate('/customer-settings');
        }, 1000);
    };

    if (!activePlan) return <div className="p-10 text-center">No plan selected. Please visit Packages page.</div>;

    return (
        <div className="min-h-screen bg-gray-50 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

                    {/* Plan Summary Sidebar */}
                    <div className="bg-lik-green-dark text-white p-8 md:w-1/3 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <Shield className="text-lik-gold" size={32} />
                                <span className="font-bold text-xl tracking-wide">LIK INSURANCE</span>
                            </div>

                            <h2 className="text-sm uppercase tracking-wider text-green-200 mb-2">Selected Plan</h2>
                            <h1 className="text-3xl font-bold text-white mb-2">{activePlan.name}</h1>
                            <div className="flex items-baseline mb-6">
                                <span className="text-2xl font-bold text-lik-gold">{activePlan.price}</span>
                                <span className="text-green-200 ml-1 text-sm">{activePlan.period}</span>
                            </div>

                            <ul className="space-y-3">
                                {activePlan.features && activePlan.features.slice(0, 4).map((feat, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-green-100">
                                        <Check size={16} className="text-lik-gold mt-0.5 shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-8 pt-6 border-t border-green-800">
                            <p className="text-xs text-green-300 leading-relaxed">
                                You are one step away from securing your future. correct details entail faster processing.
                            </p>
                        </div>
                    </div>

                    {/* Application Form */}
                    <div className="p-8 md:w-2/3">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Application</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <User size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lik-green focus:border-lik-green transition-colors"
                                            placeholder="Enter full name"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500 font-bold text-sm">+91</span>
                                        </div>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            required
                                            readOnly // Phone is fixed from login
                                            value={formData.mobile}
                                            className="block w-full pl-12 pr-3 py-3 border border-gray-200 bg-gray-50 rounded-lg text-gray-500 cursor-not-allowed"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <Check size={16} className="text-green-500" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Calendar size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            name="age"
                                            required
                                            min="18"
                                            max="80"
                                            value={formData.age}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lik-green focus:border-lik-green transition-colors"
                                            placeholder="Years"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <MapPin size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="text"
                                            name="city"
                                            required
                                            value={formData.city}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lik-green focus:border-lik-green transition-colors"
                                            placeholder="Current City"
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Mail size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-lik-green focus:border-lik-green transition-colors"
                                            placeholder="name@example.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 mt-6">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-lik-green text-white font-bold py-4 rounded-xl hover:bg-lik-green-dark transition-all shadow-lg hover:shadow-green-900/20 flex items-center justify-center gap-2 transform active:scale-[0.99]"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 size={24} className="animate-spin" /> Submitting Application...
                                        </>
                                    ) : (
                                        <>
                                            Continue to Application <ArrowRight size={20} />
                                        </>
                                    )}
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-4">
                                    By continuing, you agree to LIK's Terms of Service & Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlanApplication;
