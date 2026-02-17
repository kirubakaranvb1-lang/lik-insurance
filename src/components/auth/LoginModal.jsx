import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { X, Phone, Mail, ArrowRight, Lock, Loader2, ShieldCheck, Star, KeyRound } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, selectedPlan }) => {
    const { login, allUsers } = useAuth();
    const navigate = useNavigate();

    const [loginMethod, setLoginMethod] = useState('mobile'); // 'mobile' or 'email'
    const [step, setStep] = useState('input'); // 'input' or 'otp'
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        mobile: '',
        email: '',
        password: '',
        otp: ''
    });

    if (!isOpen) return null;

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSendOTP = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        if (formData.mobile.length !== 10) {
            setError('Please enter a valid 10-digit mobile number');
            setIsLoading(false);
            return;
        }

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setStep('otp');
            // Simulate sending SMS to admins (console log)
            console.log(`[Mock SMS] OTP sent to 8870324290 / 8610450069 for user ${formData.mobile}`);
        }, 1500);
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate OTP Verification
        if (loginMethod === 'mobile') {
            if (formData.otp !== '1234') { // Hardcoded mock OTP
                setTimeout(() => {
                    setIsLoading(false);
                    setError('Invalid OTP. Please try again (Use 1234)');
                }, 1000);
                return;
            }
        }

        setTimeout(() => {
            // Find existing user if any
            const existingUser = allUsers.find(u => u.mobile === formData.mobile);

            // Mock Users for Demo
            const mockUsers = {
                '9876543210': 'Kiruba Sanker',
                '9000012345': 'Priya Sharma',
                '8870324290': 'LIK Admin',
                '9988776655': 'Rahul Dravid'
            };

            let userName = 'Valued Customer';
            let userEmail = formData.email || '';
            let userCity = '';

            if (existingUser && existingUser.name) {
                userName = existingUser.name;
                userEmail = existingUser.email || userEmail;
                userCity = existingUser.city || '';
            } else if (mockUsers[formData.mobile]) {
                userName = mockUsers[formData.mobile];
                // Auto-fill city for key users
                if (formData.mobile === '9876543210') userCity = 'Chennai';
                if (formData.mobile === '9000012345') userCity = 'Bangalore';
            }

            // Login Success
            const userData = {
                name: userName,
                mobile: formData.mobile,
                email: userEmail,
                city: userCity,
                role: 'customer'
            };

            login(userData);
            setIsLoading(false);
            onClose();

            // Notify Admin via background (simulated) about new login
            console.log("Notifying Admins: New customer login", userData);

            if (selectedPlan) {
                navigate('/apply-plan', { state: { plan: selectedPlan } });
            } else {
                navigate('/customer-settings'); // Or dashboard
            }
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
            <div className="relative w-full max-w-lg bg-gradient-to-br from-lik-green to-lik-emerald rounded-3xl shadow-2xl overflow-hidden border border-lik-gold/20 flex flex-col transform transition-all duration-300 scale-100">

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-lik-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-20 text-green-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-all backdrop-blur-sm"
                    aria-label="Close"
                >
                    <X size={20} />
                </button>

                <div className="p-8 md:p-10 relative z-10">
                    {/* Header with Trust Badges */}
                    <div className="text-center mb-8">
                        <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-br from-lik-gold to-yellow-500 p-0.5 rounded-2xl shadow-lg shadow-lik-gold/20">
                                <div className="bg-lik-emerald p-3.5 rounded-2xl border border-white/10">
                                    <ShieldCheck className="text-lik-gold" size={40} strokeWidth={1.5} />
                                </div>
                            </div>
                        </div>
                        <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">
                            {step === 'otp' ? 'Verify Identity' : 'Secure Login'}
                        </h2>
                        <p className="text-green-200/80 text-base font-light tracking-wide">
                            {step === 'otp'
                                ? `Enter the code sent to +91 ${formData.mobile}`
                                : 'Access your premium account safely'}
                        </p>
                    </div>

                    {/* Selected Plan Summary (if any) */}
                    {selectedPlan && step === 'input' && (
                        <div className="bg-white/5 border border-lik-gold/30 rounded-2xl p-4 mb-8 flex items-start gap-4 backdrop-blur-sm">
                            <div className="bg-lik-gold/20 p-2 rounded-xl text-lik-gold shadow-inner">
                                <Star size={20} fill="currentColor" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-lik-gold uppercase tracking-wider mb-0.5">Interested Plan</p>
                                <h3 className="font-bold text-white text-lg">{selectedPlan.name}</h3>
                                <p className="text-sm text-green-200">{selectedPlan.price} {selectedPlan.period}</p>
                            </div>
                        </div>
                    )}

                    {/* Login Method Tabs */}
                    {step === 'input' && (
                        <div className="flex bg-black/20 rounded-xl p-1.5 mb-8 border border-white/5">
                            <button
                                onClick={() => setLoginMethod('mobile')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${loginMethod === 'mobile'
                                    ? 'bg-lik-gold text-lik-emerald shadow-lg shadow-lik-gold/10 scale-[1.02]'
                                    : 'text-green-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <Phone size={18} /> Mobile Number
                            </button>
                            <button
                                onClick={() => setLoginMethod('email')}
                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${loginMethod === 'email'
                                    ? 'bg-lik-gold text-lik-emerald shadow-lg shadow-lik-gold/10 scale-[1.02]'
                                    : 'text-green-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <Mail size={18} /> Email Address
                            </button>
                        </div>
                    )}

                    <form onSubmit={step === 'input' && loginMethod === 'mobile' ? handleSendOTP : handleLogin} className="space-y-6">

                        {step === 'input' && (
                            <>
                                {loginMethod === 'mobile' ? (
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-green-200 ml-1 uppercase tracking-wide">Your Mobile Number</label>
                                        <div className="relative group">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                                                <span className="text-lik-gold font-bold text-lg border-r border-white/10 pr-3">+91</span>
                                            </div>
                                            <input
                                                type="tel"
                                                name="mobile"
                                                required
                                                maxLength="10"
                                                value={formData.mobile}
                                                onChange={handleInputChange}
                                                className="w-full pl-20 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-lg font-bold placeholder:text-white/20 focus:bg-white/10 focus:border-lik-gold focus:ring-1 focus:ring-lik-gold outline-none transition-all"
                                                placeholder="98765 43210"
                                                autoFocus
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-5">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-green-200 ml-1 uppercase tracking-wide">Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-lik-gold/50" size={20} />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white font-medium placeholder:text-white/20 focus:bg-white/10 focus:border-lik-gold focus:ring-1 focus:ring-lik-gold outline-none transition-all"
                                                    placeholder="name@example.com"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-green-200 ml-1 uppercase tracking-wide">Password</label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-lik-gold/50" size={20} />
                                                <input
                                                    type="password"
                                                    name="password"
                                                    required
                                                    value={formData.password}
                                                    onChange={handleInputChange}
                                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white font-medium placeholder:text-white/20 focus:bg-white/10 focus:border-lik-gold focus:ring-1 focus:ring-lik-gold outline-none transition-all"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}

                        {step === 'otp' && (
                            <div className="animate-in slide-in-from-right duration-400">
                                <label className="block text-sm font-bold text-green-200 ml-1 mb-2 uppercase tracking-wide">One-Time Password (OTP)</label>
                                <div className="relative group">
                                    <KeyRound size={24} className="absolute left-5 top-1/2 -translate-y-1/2 text-lik-gold group-focus-within:scale-110 transition-transform" />
                                    <input
                                        type="text"
                                        name="otp"
                                        required
                                        maxLength="4"
                                        value={formData.otp}
                                        onChange={handleInputChange}
                                        className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-center text-3xl font-bold tracking-[0.5em] text-white focus:bg-white/10 focus:border-lik-gold focus:ring-2 focus:ring-lik-gold/20 outline-none transition-all placeholder:text-white/10 placeholder:tracking-normal"
                                        placeholder="••••"
                                        autoFocus
                                    />
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-green-300/60 text-sm">Didn't receive code?</span>
                                    <button type="button" className="text-lik-gold font-bold text-sm hover:text-white hover:underline transition-colors flex items-center gap-1">
                                        Resend SMS <ArrowRight size={14} />
                                    </button>
                                </div>
                                <div className="mt-6 text-center">
                                    <span className="inline-block bg-white/5 text-green-300 px-3 py-1 rounded-full text-xs border border-white/5">
                                        Use <span className="text-white font-mono font-bold">1234</span> for testing
                                    </span>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-500/20 border border-red-500/50 text-red-100 p-3 rounded-xl text-center text-sm font-bold animate-pulse flex items-center justify-center gap-2">
                                <ShieldCheck size={16} /> {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-lik-gold text-lik-emerald font-bold py-4 rounded-xl hover:bg-white hover:text-lik-green-dark transition-all shadow-lg shadow-lik-gold/20 hover:shadow-xl hover:shadow-white/10 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 text-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {isLoading ? (
                                <Loader2 size={24} className="animate-spin" />
                            ) : (
                                <>
                                    {step === 'input'
                                        ? (loginMethod === 'mobile' ? 'Get Secure OTP' : 'Login Securely')
                                        : 'Verify & Access Dashboard'
                                    }
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-xs text-green-300/40 flex items-center justify-center gap-2">
                            <Lock size={12} /> 256-bit SSL Encrypted Connection
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
