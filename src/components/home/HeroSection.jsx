import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Briefcase, Award, ArrowRight, Lock } from 'lucide-react';

const HeroSection = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const navigate = useNavigate();

    const stats = [
        { icon: <Briefcase />, value: "20+", label: "Insurance Plans" },
        { icon: <Users />, value: "50K+", label: "Happy Families" },
        { icon: <ShieldCheck />, value: "200+", label: "Expert Agents" },
        { icon: <Award />, value: "15+", label: "Years of Trust" }
    ];

    const scrollToProducts = () => {
        const element = document.getElementById('products');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative bg-[#022c22] overflow-hidden min-h-[90vh] flex items-center font-sans">
            {/* Background Effects - Deep Emerald Green Theme */}
            <div className="absolute inset-0 z-0">
                {/* Main Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#115e59] opacity-40"></div>

                {/* Circular Glows */}
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full bg-[#10b981]/10 blur-[120px] animate-pulse duration-[8s]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#d97706]/10 blur-[100px]"></div>

                {/* Noise Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Column: Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Trust Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center space-x-2 bg-[#d97706]/10 border border-[#d97706]/20 rounded-full px-4 py-2"
                        >
                            <ShieldCheck size={16} className="text-[#fbbf24]" />
                            <span className="text-[#fbbf24] text-sm font-medium tracking-wide">Trusted by 50,000+ Families</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.1] text-[#f0fdf4]"
                        >
                            Protecting What <br />
                            <span className="text-[#fbbf24] italic relative inline-block">
                                Matters Most
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#fbbf24] opacity-40" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C65.8016 3.66663 158.001 -1.33333 198.001 3.99999" stroke="currentColor" strokeWidth="3"></path></svg>
                            </span>
                        </motion.h1>

                        {/* Supporting Text */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-[#cbd5e1] font-light leading-relaxed max-w-xl mx-auto lg:mx-0"
                        >
                            Secure your future with Lik Insurance Kompany. We offer comprehensive plans tailored to your needs with transparency, integrity, and speed.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                        >
                            <button
                                onClick={scrollToProducts}
                                className="px-8 py-4 bg-[#fbbf24] text-[#064e3b] font-bold rounded-lg shadow-[0_4px_14px_0_rgba(251,191,36,0.39)] hover:shadow-[0_6px_20px_rgba(251,191,36,0.23)] hover:bg-[#f59e0b] transition ease-in-out duration-200 transform hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center gap-2"
                            >
                                Explore Plans <ArrowRight size={20} />
                            </button>
                            <button
                                onClick={() => user ? navigate('/customer-settings') : navigate('/login')}
                                className="px-8 py-4 border border-[#fbbf24] text-[#fbbf24] font-medium rounded-lg hover:bg-[#fbbf24]/10 transition ease-in-out duration-200 w-full sm:w-auto flex items-center justify-center gap-2"
                            >
                                <Lock size={18} /> {user ? 'My Dashboard' : 'Customer Login'}
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Column: Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative"
                    >
                        {/* Background Blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial-gradient from-[#065f46]/40 to-transparent blur-3xl -z-10"></div>

                        <div className="grid grid-cols-2 gap-4 sm:gap-6">
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -5 }}
                                    className={`
                                        backdrop-blur-md bg-[#064e3b]/30 border border-[#a7f3d0]/10 p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center
                                        ${idx === 1 || idx === 3 ? 'lg:translate-y-12' : ''}
                                    `}
                                >
                                    <div className="w-12 h-12 bg-[#fbbf24]/10 rounded-full flex items-center justify-center mb-4 text-[#fbbf24]">
                                        {React.cloneElement(stat.icon, { size: 24 })}
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                                    <p className="text-xs text-[#94a3b8] uppercase tracking-wider font-semibold">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
