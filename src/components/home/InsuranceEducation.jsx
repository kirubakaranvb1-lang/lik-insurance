import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Home, Briefcase, User, Car, Settings } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const InsuranceEducation = () => {
    // English content provided by user. 
    // Ideally we would add Tamil translations in Context, but for this specific large block 
    // we will stick to English or simple static text for now unless user asks for full translation of this specific block.

    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0 }
    };

    const cards = [
        {
            title: "Life & Health 🧬",
            desc: "Focuses on protecting people. Includes Life Insurance (financial support) and Health Insurance (medical expenses).",
            icon: <Heart size={48} className="text-red-500" />,
            color: "bg-red-50 border-red-200"
        },
        {
            title: "Property & Liability 🏠",
            desc: "Focuses on 'things' and responsibilities. Covers Home, Auto, and Liability for damages to others.",
            icon: <Home size={48} className="text-blue-500" />,
            color: "bg-blue-50 border-blue-200"
        },
        {
            title: "Specialized Coverage 💼",
            desc: "Focuses on specific risks. Includes Disability, Pet, or Business Insurance.",
            icon: <Briefcase size={48} className="text-purple-500" />,
            color: "bg-purple-50 border-purple-200"
        }
    ];

    const steps = [
        { title: "Personal Protection 🧘", desc: "Long-term safety net for individuals.", icon: <User size={32} /> },
        { title: "Asset Protection 🚗", desc: "Covers cars, homes, and businesses.", icon: <Car size={32} /> },
        { title: "The Insurance Process ⚙️", desc: "How premiums and claims work.", icon: <Settings size={32} /> }
    ];

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Intro */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="inline-block p-4 rounded-full bg-lik-gold-light mb-4"
                    >
                        <Shield className="w-16 h-16 text-lik-green" />
                    </motion.div>
                    <h2 className="text-3xl md:text-5xl font-bold text-lik-green mb-6">Understanding Insurance</h2>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                        Insurance 🛡️ is a financial safety net that helps protect you, your family, and your property from unexpected costs.
                        By paying a small amount regularly (a premium), we agree to pay for large, specific losses if they happen.
                    </p>
                </div>

                {/* Animated Cards */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
                >
                    {cards.map((card, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            whileHover={{ scale: 1.05, rotate: 1 }}
                            className={`p-8 rounded-2xl border-2 shadow-xl ${card.color} flex flex-col items-center text-center relative overflow-hidden`}
                        >
                            {/* Animated Background Blob */}
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                                transition={{ duration: 10, repeat: Infinity }}
                                className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-white opacity-40 rounded-full blur-2xl"
                            />

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="mb-6 bg-white p-4 rounded-full shadow-md z-10"
                            >
                                {card.icon}
                            </motion.div>

                            <h3 className="text-2xl font-bold text-gray-800 mb-4 z-10">{card.title}</h3>
                            <p className="text-gray-600 z-10">{card.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Guiding Questions / Steps */}
                <div className="bg-lik-green-dark text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 flex justify-center items-center">
                        <Settings size={400} />
                    </div>

                    <div className="relative z-10 text-center">
                        <h3 className="text-3xl font-bold text-lik-gold mb-12">Looking deeper... which area interests you first?</h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {steps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                                    className="p-6 rounded-xl border border-lik-gold/30 bg-white/5 backdrop-blur-sm cursor-pointer transition-colors"
                                >
                                    <div className="flex justify-center mb-4 text-lik-gold">
                                        {step.icon}
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                                    <p className="text-sm opacity-80">{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default InsuranceEducation;
