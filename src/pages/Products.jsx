import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Heart, Check, Star, Car, Home,
    Plane, Briefcase, Activity, Zap, X, MessageCircle
} from 'lucide-react';

const Products = () => {
    const [activeTab, setActiveTab] = useState('life');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        plan: '',
        mobile: ''
    });

    const openModal = (planName) => {
        setSelectedPlan(planName);
        setFormData(prev => ({ ...prev, plan: planName }));
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setFormData({ name: '', plan: '', mobile: '' });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, plan, mobile } = formData;

        // Construct WhatsApp Message
        const message = `Hello, I am interested in the *${plan}*.\n\n*My Details:*\nName: ${name}\nMobile: ${mobile}\n\nPlease contact me.`;

        // Encode for URL
        const encodedMessage = encodeURIComponent(message);

        // WhatsApp URL (Direct logic as per request: 8870324290 & 8610450069)
        // Using the primary number for the direct link implementation
        const whatsappUrl = `https://wa.me/918870324290?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
        closeModal();
    };

    const categories = [
        { id: 'life', label: 'Life', icon: <Heart size={18} /> },
        { id: 'health', label: 'Health', icon: <Activity size={18} /> },
        { id: 'motor', label: 'Motor', icon: <Car size={18} /> },
        { id: 'travel', label: 'Travel', icon: <Plane size={18} /> },
        { id: 'home', label: 'Home', icon: <Home size={18} /> },
        { id: 'business', label: 'Business', icon: <Briefcase size={18} /> }
    ];

    const plans = {
        life: [
            {
                name: "Monthly Shield",
                price: "₹1,499",
                period: "/ month",
                recommended: false,
                features: ["Basic Life Cover", "Accidental Death", "Monthly Renewal", "Digital Policy", "Email & SMS Support"]
            },
            {
                name: "Annual Secure",
                price: "₹15,999",
                period: "/ year",
                recommended: true,
                features: ["Enhanced Life Cover 2x", "Critical Illness Rider", "Tax Benefits (80C)", "Priority Claims", "Free Health Checkup", "Cashless Network"]
            },
            {
                name: "Lifetime Legacy",
                price: "₹25 Lakhs",
                period: " one-time",
                recommended: false,
                features: ["Whole Life Coverage", "Return of Premium", "Wealth Accumulation", "Global Medical Cover", "Dedicated Manager", "Concierge Claims"]
            },
            {
                name: "Family Protect",
                price: "₹1,200",
                period: "/ month",
                recommended: false,
                features: ["Family-wide coverage", "Child Education Benefit", "Spouse Cover", "Term Renewable"]
            },
            {
                name: "Senior Secure",
                price: "₹2,500",
                period: "/ month",
                recommended: false,
                features: ["Age 60+ Special Plan", "Medical Support", "No Medical Test", "Pension Benefit"]
            }
        ],
        health: [
            {
                name: "Health Basic",
                price: "₹5,000",
                period: "/ year",
                recommended: false,
                features: ["Essential Cover", "Cashless Hospitalization", "Day Care Procedures", "Digital Health Card"]
            },
            {
                name: "Family Health Plus",
                price: "₹12,000",
                period: "/ year",
                recommended: true,
                features: ["Floater Cover (4 Members)", "Maternity Benefit", "Newborn Cover", "Annual Health Checkup", "AYUSH Treatment", "No Claim Bonus"]
            },
            {
                name: "Critical Care Pro",
                price: "₹8,000",
                period: "/ year",
                recommended: false,
                features: ["Covers 32 Critical Illnesses", "Lump Sum Payout", "Second Opinion", "Income Replacement"]
            },
            {
                name: "Senior Care Shield",
                price: "₹15,000",
                period: "/ year",
                recommended: false,
                features: ["Pre-existing Disease Cover", "Domiciliary Hospitalization", "Organ Donor Expenses", "Lifelong Renewal"]
            }
        ],
        motor: [
            {
                name: "Bike Protect",
                price: "₹999",
                period: "/ year",
                recommended: false,
                features: ["Third Party Liability", "Personal Accident Cover", "Digital Policy", "Quick Renewal"]
            },
            {
                name: "Car Secure",
                price: "₹4,500",
                period: "/ year",
                recommended: true,
                features: ["Comprehensive Cover", "Own Damage", "Roadside Assistance", "Engine Protection", "Zero Depreciation", "Key Replacement"]
            },
            {
                name: "Zero Dep Plan",
                price: "₹6,000",
                period: "/ year",
                recommended: false,
                features: ["100% Part Replacement", "Consumables Cover", "Tyre Protection", "Return to Invoice"]
            },
            {
                name: "Commercial Vehicle",
                price: "Custom",
                period: "",
                recommended: false,
                features: ["Fleet Coverage", "Driver & Cleaner Cover", "Third Party & OD", "Legal Liability"]
            }
        ],
        travel: [
            {
                name: "Domestic Travel",
                price: "₹299",
                period: "/ trip",
                recommended: false,
                features: ["Flight Delay", "Baggage Loss", "Trip Cancellation", "Medical Emergency"]
            },
            {
                name: "International Plus",
                price: "₹1,500",
                period: "/ trip",
                recommended: true,
                features: ["Global Medical Cover", "Passport Loss", "Emergency Evacuation", "Hijack Distress Allowance", "Missed Connection", "Personal Liability"]
            },
            {
                name: "Student Secure",
                price: "₹5,000",
                period: "/ year",
                recommended: false,
                features: ["University Compliant", "Study Interruption", "Sponsor Protection", "Bail Bond"]
            },
            {
                name: "Multi-Trip Annual",
                price: "₹3,500",
                period: "/ year",
                recommended: false,
                features: ["Unlimited Trips", "Business Travel", "Flat Rate Premium", "Worldwide Coverage"]
            }
        ],
        home: [
            {
                name: "Structure Cover",
                price: "₹1,500",
                period: "/ year",
                recommended: false,
                features: ["Fire & Allied Perils", "Earthquake", "Flood & Storm", "Terrorism Cover"]
            },
            {
                name: "Home Shield",
                price: "₹4,500",
                period: "/ year",
                recommended: true,
                features: ["Structure + Contents", "Burglary & Theft", "Electronics Breakdown", "Jewelry Cover", "Alternative Accommodation", "Public Liability"]
            },
            {
                name: "Rental Cover",
                price: "₹2,000",
                period: "/ year",
                recommended: false,
                features: ["Tenant Liability", "Loss of Rent", "Content Protection", "Accidental Damage"]
            },
            {
                name: "Estate Protect",
                price: "₹10,000",
                period: "/ year",
                recommended: false,
                features: ["High Value Villa", "Art & Antiques", "Garden/Pool Cover", "Domestic Staff Cover"]
            }
        ],
        business: [
            {
                name: "SME Protect",
                price: "₹3,500",
                period: "/ year",
                recommended: false,
                features: ["Office Contents", "Money in Transit", "Plate Glass", "Neon Signs"]
            },
            {
                name: "Shop Keeper",
                price: "₹5,000",
                period: "/ year",
                recommended: true,
                features: ["Stock Protection", "Burglary", "Fire", "Business Interruption", "Employee Dishonesty", "Public Liability"]
            },
            {
                name: "Liability Shield",
                price: "Custom",
                period: "",
                recommended: false,
                features: ["Professional Indemnity", "Product Liability", "Directors & Officers", "Cyber Liability"]
            },
            {
                name: "Group Insurance",
                price: "Custom",
                period: "",
                recommended: false,
                features: ["Employee Health", "Group Personal Accident", "Workmen Compensation", "Affordable Premiums"]
            }
        ]
    };

    return (
        <div className="min-h-screen bg-lik-white font-sans pt-20 pb-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-lik-green-dark mb-4">
                        Insurance Packages
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
                        Simple, transparent pricing for every income level. Choose the plan that fits your life.
                    </p>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`
                                flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300
                                ${activeTab === cat.id
                                    ? 'bg-lik-green text-white shadow-lg transform -translate-y-1'
                                    : 'bg-white text-gray-600 hover:bg-lik-gold/10 hover:text-lik-green border border-gray-200'}
                            `}
                        >
                            {cat.icon}
                            <span>{cat.label}</span>
                        </button>
                    ))}
                </div>

                {/* Pricing Grid */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                >
                    {plans[activeTab].map((plan, index) => (
                        <div
                            key={index}
                            className={`
                                relative bg-white rounded-3xl p-6 flex flex-col h-full transition-all duration-300
                                ${plan.recommended
                                    ? 'border-2 border-lik-gold shadow-[0_20px_50px_rgba(251,191,36,0.15)] transform md:-translate-y-2 z-10'
                                    : 'border border-gray-100 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:border-lik-gold/30'}
                            `}
                        >
                            {plan.recommended && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-lik-gold text-lik-green-dark text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-1 uppercase tracking-wider whitespace-nowrap">
                                    <Star size={12} fill="currentColor" /> Recommended
                                </div>
                            )}

                            <div className="mb-6 pt-2 text-center">
                                <h3 className="text-xl font-bold text-lik-green-dark font-display mb-3">{plan.name}</h3>
                                <div className="flex items-baseline justify-center text-lik-green-dark">
                                    <span className="text-3xl font-bold tracking-tight">{plan.price}</span>
                                    {plan.period && <span className="text-gray-500 text-xs font-medium ml-1">{plan.period}</span>}
                                </div>
                            </div>

                            <div className="flex-grow mb-8 px-2">
                                <ul className="space-y-3">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start text-sm">
                                            <div className="mt-0.5 mr-3 flex-shrink-0 w-4 h-4 rounded-full bg-lik-gold/10 flex items-center justify-center text-lik-gold">
                                                <Check size={10} strokeWidth={3} />
                                            </div>
                                            <span className="text-gray-600 leading-relaxed font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                onClick={() => openModal(plan.name)}
                                className={`
                                    w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm
                                    ${plan.recommended
                                        ? 'bg-lik-green text-white hover:bg-lik-green-dark hover:shadow-lg'
                                        : 'bg-white border-2 border-gray-100 text-gray-700 hover:border-lik-gold hover:text-lik-green-dark'}
                                `}
                            >
                                Choose Plan
                            </button>
                        </div>
                    ))}
                </motion.div>

                {/* Trust Badge */}
                <div className="mt-20 text-center">
                    <div className="inline-flex items-center gap-2 bg-lik-emerald/5 px-6 py-3 rounded-full border border-lik-emerald/10">
                        <Shield size={18} className="text-lik-emerald" />
                        <span className="text-lik-emerald font-medium text-sm">
                            Need help choosing? Our advisors are ready to assist. <a href="tel:8870324290" className="underline font-bold hover:text-lik-green-dark">Call 8870324290</a>
                        </span>
                    </div>
                </div>

            </div>

            {/* Lead Capture Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative"
                        >
                            {/* Close Button */}
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 p-2 rounded-full z-10"
                            >
                                <X size={20} />
                            </button>

                            <div className="p-8">
                                <div className="text-center mb-8">
                                    <div className="w-16 h-16 bg-lik-green/10 rounded-full flex items-center justify-center mx-auto mb-4 text-lik-green">
                                        <MessageCircle size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-lik-green-dark mb-2">Get Your Quote</h3>
                                    <p className="text-sm text-gray-500">
                                        Fill in your details to inquire about the <span className="font-bold text-lik-green">{selectedPlan}</span>.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green transition-all"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Selected Plan</label>
                                        <input
                                            type="text"
                                            name="plan"
                                            value={formData.plan}
                                            readOnly
                                            className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 text-gray-500 cursor-not-allowed font-medium"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Mobile Number</label>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green transition-all"
                                            placeholder="Enter your mobile number"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-lik-green hover:bg-lik-green-dark text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2"
                                    >
                                        <MessageCircle size={20} />
                                        Send via WhatsApp
                                    </button>

                                    <p className="text-xs text-center text-gray-400 mt-4">
                                        By clicking send, you agree to receive a WhatsApp message from our team.
                                    </p>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Products;
