import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    Phone, ArrowRight, ShieldCheck, Lock, CheckCircle,
    Star, Users, ChevronRight, Loader
} from 'lucide-react';

const CustomerLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    // State
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [step, setStep] = useState(1); // 1: Mobile, 2: OTP
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Derived from location if redirected from plan selection
    const selectedPlan = location.state?.plan;

    // Handle Mobile Input
    const handleMobileChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length <= 10) {
            setMobile(value);
            setError('');
        }
    };

    // Handle OTP Input
    const handleOtpChange = (index, value) => {
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    // Submit Mobile
    const handleSendOtp = (e) => {
        e.preventDefault();
        if (mobile.length !== 10) {
            setError('Please enter a valid 10-digit mobile number.');
            return;
        }

        setIsLoading(true);
        // Simulate API
        setTimeout(() => {
            setIsLoading(false);
            setStep(2);
        }, 1500);
    };

    // Submit OTP
    const handleVerifyOtp = (e) => {
        e.preventDefault();
        const enteredOtp = otp.join('');
        if (enteredOtp.length !== 4) {
            setError('Please enter the 4-digit code.');
            return;
        }

        setIsLoading(true);
        // Simulate Verification
        setTimeout(() => {
            if (enteredOtp !== '1234') {
                setError('Invalid OTP. Try 1234.');
                setIsLoading(false);
                return;
            }

            // Success - Default to generic user
            const userData = {
                name: 'Valued Customer',
                mobile: mobile,
                role: 'customer',
                loginTime: new Date().toISOString()
            };

            login(userData);

            if (selectedPlan) {
                navigate('/apply-plan', { state: { plan: selectedPlan } });
            } else {
                navigate('/customer-settings');
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen flex bg-white font-sans">

            {/* Left Side - Visuals (Hidden on small mobile) */}
            <div className="hidden lg:flex lg:w-1/2 bg-lik-green-dark relative overflow-hidden flex-col justify-between p-12 text-white">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-lik-green-dark/95 to-lik-emerald/90"></div>

                {/* Branding */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                        <ShieldCheck size={32} className="text-lik-gold" />
                    </div>
                    <div>
                        <h1 className="font-display font-bold text-2xl tracking-wide">LIK INSURANCE</h1>
                        <p className="text-xs text-lik-gold tracking-[0.2em] font-light">LIFE INSURANCE KOMPANY</p>
                    </div>
                </div>

                {/* Testimonial / Value Prop */}
                <div className="relative z-10 max-w-lg">
                    <div className="flex gap-1 mb-4">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="fill-lik-gold text-lik-gold" />)}
                    </div>
                    <h2 className="text-4xl font-display font-bold leading-tight mb-6">
                        "Secure your family's future with the most trusted insurance partner."
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-10 h-10 rounded-full border-2 border-lik-green-dark" />
                            <img src="https://i.pravatar.cc/100?img=5" alt="User" className="w-10 h-10 rounded-full border-2 border-lik-green-dark" />
                            <img src="https://i.pravatar.cc/100?img=8" alt="User" className="w-10 h-10 rounded-full border-2 border-lik-green-dark" />
                        </div>
                        <p className="text-sm font-medium text-green-100">Trusted by <span className="text-white font-bold">2M+ Families</span></p>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="relative z-10 flex gap-8 text-xs text-green-200/60 font-medium">
                    <span>ISO 27001 Certified</span>
                    <span>256-bit SSL Secure</span>
                    <span>IRDAI Registered</span>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
                <div className="max-w-md w-full animate-in fade-in slide-in-from-bottom-4 duration-700">

                    {/* Header for Mobile (Logo visible only on mobile here) */}
                    <div className="lg:hidden flex justify-center mb-10">
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={32} className="text-lik-green" />
                            <span className="font-bold text-2xl text-lik-green-dark">LIK INSURANCE</span>
                        </div>
                    </div>

                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            {step === 1 ? 'Welcome Back' : 'Verify Mobile'}
                        </h2>
                        <p className="text-gray-500 text-lg">
                            {step === 1
                                ? 'Enter your mobile number to access your secure dashboard.'
                                : `We sent a 4-digit code to +91 ${mobile}`}
                        </p>
                    </div>

                    {/* Step 1: Mobile Number Only */}
                    {step === 1 && (
                        <form onSubmit={handleSendOtp} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Mobile Number</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <span className="text-gray-400 font-bold text-lg">+91</span>
                                        <div className="h-6 w-px bg-gray-200 mx-3"></div>
                                    </div>
                                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-lik-green transition-colors" size={20} />
                                    <input
                                        type="tel"
                                        value={mobile}
                                        onChange={handleMobileChange}
                                        className="block w-full pl-20 pr-12 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl text-lg font-bold text-gray-900 placeholder:text-gray-300 focus:border-lik-green focus:bg-white focus:ring-4 focus:ring-lik-green/10 transition-all outline-none"
                                        placeholder="00000 00000"
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || mobile.length < 10}
                                className="w-full bg-lik-green text-white font-bold py-4 rounded-2xl hover:bg-lik-green-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-3 text-lg"
                            >
                                {isLoading ? <Loader className="animate-spin" /> : <>Get OTP <ArrowRight /></>}
                            </button>
                        </form>
                    )}

                    {/* Step 2: OTP */}
                    {step === 2 && (
                        <form onSubmit={handleVerifyOtp} className="space-y-8">
                            <div className="flex justify-center gap-4">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="tel"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-16 h-16 text-center text-3xl font-bold bg-gray-50 border-2 border-gray-200 rounded-2xl focus:border-lik-green focus:bg-white focus:ring-4 focus:ring-lik-green/10 transition-all outline-none"
                                    />
                                ))}
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="text-gray-500 hover:text-gray-900 font-medium"
                                >
                                    Change Number
                                </button>
                                <button
                                    type="button"
                                    className="text-lik-green font-bold hover:underline"
                                >
                                    Resend OTP
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || otp.join('').length < 4}
                                className="w-full bg-lik-green text-white font-bold py-4 rounded-2xl hover:bg-lik-green-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-3 text-lg"
                            >
                                {isLoading ? <Loader className="animate-spin" /> : <>Verify & Login <CheckCircle /></>}
                            </button>
                        </form>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mt-8 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 animate-in fade-in slide-in-from-top-2">
                            <ShieldCheck size={20} />
                            <p className="font-medium text-sm">{error}</p>
                        </div>
                    )}

                    {/* Simple Trust Footer */}
                    <div className="mt-16 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
                            <Lock size={14} /> 256-bit SSL Secure Encryption
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CustomerLogin;
