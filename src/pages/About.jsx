import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Target, Eye, Heart, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

const About = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#FDFBF7] min-h-screen font-sans">

            {/* Header Section */}
            <div className="relative py-32 px-4 sm:px-6 lg:px-8 text-center overflow-hidden bg-lik-green">
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80"
                        alt="Company Headquarters"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-lik-green/90 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-lik-green/50 via-transparent to-lik-green/90"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10"
                >
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-wide flex flex-wrap justify-center gap-x-4 gap-y-2">
                        {/* Animated "Life Insurance" */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.1 }
                                }
                            }}
                            className="flex"
                        >
                            {"Life Insurance".split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </motion.div>

                        {/* Special Effect for "Kompany" */}
                        <motion.span
                            className="text-lik-gold italic relative"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
                            whileHover={{
                                textShadow: "0px 0px 8px rgb(250, 204, 21)",
                                scale: 1.1
                            }}
                        >
                            Kompany
                            <motion.span
                                className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear", repeatDelay: 1 }}
                            />
                        </motion.span>
                    </h1>
                    <p className="text-white text-xl font-light max-w-2xl mx-auto leading-relaxed dropshadow-md">
                        Built on the pillars of trust, affordability, and absolute transparency.
                        Protecting your future with integrity.
                    </p>
                </motion.div>
            </div>

            {/* 3-Column Grid: Mission, Vision, Values */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 -mt-16 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1: Mission */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 hover:shadow-2xl hover:border-lik-gold/30 transition-all duration-300 group"
                    >
                        <div className="bg-lik-green/5 w-16 h-16 rounded-2xl flex items-center justify-center text-lik-green mb-8 group-hover:bg-lik-green group-hover:text-white transition-colors duration-300">
                            <Target size={32} />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Our Mission</h3>
                        <p className="text-gray-600 leading-relaxed">
                            To demystify insurance by offering clear, affordable, and comprehensive protection. We strive to make financial security accessible to every family, ensuring peace of mind across generations.
                        </p>
                    </motion.div>

                    {/* Card 2: Vision */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 hover:shadow-2xl hover:border-lik-gold/30 transition-all duration-300 group"
                    >
                        <div className="bg-lik-green/5 w-16 h-16 rounded-2xl flex items-center justify-center text-lik-green mb-8 group-hover:bg-lik-green group-hover:text-white transition-colors duration-300">
                            <Eye size={32} />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Our Vision</h3>
                        <p className="text-gray-600 leading-relaxed">
                            To be the most trusted life insurance partner in the region, recognized for our unwavering commitment to customer satisfaction, ethical practices, and rapid claim settlements.
                        </p>
                    </motion.div>

                    {/* Card 3: Values */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 hover:shadow-2xl hover:border-lik-gold/30 transition-all duration-300 group"
                    >
                        <div className="bg-lik-green/5 w-16 h-16 rounded-2xl flex items-center justify-center text-lik-green mb-8 group-hover:bg-lik-green group-hover:text-white transition-colors duration-300">
                            <Heart size={32} />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Our Values</h3>
                        <p className="text-gray-600 leading-relaxed">
                            <strong>Integrity:</strong> We do what is right, always.<br />
                            <strong>Transparency:</strong> No hidden clauses, just honest coverage.<br />
                            <strong>Empathy:</strong> We treat every claim with the care it deserves.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* What LIK Offers */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-lik-green mb-4">What LIK Offers</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        A complete range of insurance products designed for every stage of life and every income level.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Life Insurance",
                            items: ["Term Life", "Whole Life", "Endowment", "ULIPs"]
                        },
                        {
                            title: "Health Insurance",
                            items: ["Individual Health", "Family Floater", "Critical Illness", "Group Health"]
                        },
                        {
                            title: "Vehicle & Property",
                            items: ["Motor Insurance", "Home Insurance", "Property Insurance", "Marine/Cargo"]
                        },
                        {
                            title: "Specialized",
                            items: ["Travel Insurance", "Cyber Insurance", "Liability Insurance", "Pet Insurance"]
                        }
                    ].map((category, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-lik-gold/30 transition-all duration-300 group">
                            <h3 className="text-xl font-serif font-bold text-lik-green-dark mb-6 border-b-2 border-lik-gold/20 pb-2 inline-block group-hover:border-lik-gold transition-colors">{category.title}</h3>
                            <ul className="space-y-3">
                                {category.items.map((item, i) => (
                                    <li key={i} className="flex items-center text-gray-700 font-medium">
                                        <span className="w-2 h-2 bg-lik-gold rounded-full mr-3 shrink-0 group-hover:scale-125 transition-transform"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Leadership & Location */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-20">

                {/* Leadership Text */}
                <div className="space-y-8">
                    <h2 className="text-4xl font-serif font-bold text-lik-green">Leadership Team</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Led by industry veterans who believe in people over profits. Our leadership team brings decades of experience in underwriting, claims management, and customer service.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-lik-gold/20 rounded-full flex items-center justify-center text-lik-green font-bold text-xl">K</div>
                            <div>
                                <h4 className="font-bold text-gray-900">Kishore</h4>
                                <p className="text-sm text-lik-green uppercase tracking-wider font-bold">Department Manager</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-lik-gold/20 rounded-full flex items-center justify-center text-lik-green font-bold text-xl">RR</div>
                            <div>
                                <h4 className="font-bold text-gray-900">Kirubakaran R R</h4>
                                <p className="text-sm text-lik-green uppercase tracking-wider font-bold">Employee Manager</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="bg-lik-green text-white p-10 rounded-[2rem] relative overflow-hidden shadow-2xl">
                    {/* Decor */}
                    <Shield className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64" />

                    <h2 className="text-3xl font-serif font-bold mb-10 text-white drop-shadow-sm">Visit Our Headquarters</h2>

                    <div className="space-y-10 relative z-10">
                        <div className="flex items-start space-x-6">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 shadow-inner">
                                <MapPin className="text-lik-gold w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl mb-2 text-white tracking-wide">Chennai Office</h4>
                                <p className="text-gray-200 leading-relaxed text-lg font-normal opacity-90">
                                    Near Velammal Engineering College,<br />
                                    Ambattur-Redhills Road, Chennai – 66,<br />
                                    Thiruvallur District, Tamil Nadu.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 shadow-inner">
                                <Phone className="text-lik-gold w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl mb-2 text-white tracking-wide">Call Us</h4>
                                <p className="text-lik-gold font-medium text-2xl tracking-tight">8870324290 / 861 045 0069</p>
                                <p className="text-gray-300 text-sm mt-1 uppercase tracking-wider">Mon-Fri, 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-6">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 shadow-inner">
                                <Mail className="text-lik-gold w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xl mb-2 text-white tracking-wide">Email Support</h4>
                                <p className="text-white text-xl border-b border-lik-gold/30 pb-1 inline-block hover:text-lik-gold transition-colors cursor-pointer">
                                    support@lik-insurance.com
                                </p>
                                <p className="text-gray-300 text-sm mt-2">We reply within 24 hours.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            {/* Footer Access Link */}
            <div className="text-center pb-12 pt-8">
                <button
                    onClick={() => navigate('/secure-customer-details')}
                    className="flex items-center justify-center gap-2 mx-auto px-4 py-2 bg-gray-100 hover:bg-lik-green hover:text-white rounded-lg transition-all text-sm font-medium text-gray-600 border border-gray-200"
                >
                    <ShieldCheck size={16} /> Access Customer Records
                </button>
            </div>
        </div>
    );
};

export default About;
