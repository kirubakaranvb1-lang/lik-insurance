import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { WhatsAppService } from '../utils/WhatsAppService';

const Packages = ({ onOpenLogin }) => {
    const { user } = useAuth();
    const [processingPlan, setProcessingPlan] = useState(null);

    const handleChoosePlan = (plan) => {
        if (!user) {
            // If not logged in, open login modal
            onOpenLogin();
            return;
        }

        // If logged in, automatically send notification
        setProcessingPlan(plan.name);

        const message = `*New Plan Interest*\n\nPackage: ${plan.name} (${plan.price})\n\n*Customer Details:*\nName: ${user.name}\nMobile: ${user.mobile}\nEmail: ${user.email || 'N/A'}`;
        const encodedMessage = encodeURIComponent(message);
        const phones = ["8870324290", "8610450069"];

        // Open WhatsApp for both numbers
        phones.forEach((phone, index) => {
            setTimeout(() => {
                window.open(`https://wa.me/91${phone}?text=${encodedMessage}`, '_blank');
            }, index * 1000);
        });

        // Reset state after delay
        setTimeout(() => {
            setProcessingPlan(null);
        }, 3000);
    };

    const plans = [
        {
            name: "Monthly Shield",
            price: "₹1,499",
            period: "/month",
            features: [
                "Basic Life Cover",
                "Accidental Death Benefit",
                "Monthly Renewals",
                "Digital Policy Document"
            ],
            recommended: false
        },
        {
            name: "Annual Secure",
            price: "₹15,999",
            period: "/year",
            features: [
                "Enhanced Life Cover (2x)",
                "Critical Illness Rider",
                "Tax Benefits (80C)",
                "Priority Claim Support",
                "Free Health Checkup"
            ],
            recommended: true
        },
        {
            name: "Lifetime Legacy",
            price: "₹25 Lakhs",
            period: " One-time",
            features: [
                "Whole Life Coverage (to age 99)",
                "Return of Premium",
                "Wealth Accumulation",
                "Global Medical Cover",
                "Dedicated Relationship Manager"
            ],
            recommended: false
        }
    ];

    return (
        <div className="pt-10 pb-20 bg-lik-gold-light/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-lik-green mb-6">Insurance Packages</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Simple, transparent pricing for every income level. Choose the plan that fits your life.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 ${plan.recommended ? 'border-lik-gold transform scale-105 z-10' : 'border-transparent'}`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-lik-gold text-lik-green font-bold px-4 py-1 rounded-full text-sm shadow-md flex items-center">
                                    <Star size={14} className="mr-1 fill-current" /> Recommended
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-6">
                                <span className="text-4xl font-black text-lik-green">{plan.price}</span>
                                <span className="text-gray-500 ml-1">{plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feat, fIdx) => (
                                    <li key={fIdx} className="flex items-start">
                                        <Check className="text-lik-gold shrink-0 mt-1 mr-3" size={20} />
                                        <span className="text-gray-700">{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleChoosePlan(plan)}
                                disabled={processingPlan === plan.name}
                                className={`w-full py-3 rounded-xl font-bold transition flex justify-center items-center gap-2 ${plan.recommended
                                    ? 'bg-lik-green text-white hover:bg-lik-green-dark shadow-lg hover:shadow-xl'
                                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                    }`}
                            >
                                {processingPlan === plan.name ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" /> Processing...
                                    </>
                                ) : (
                                    "Choose Plan"
                                )}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Packages;
