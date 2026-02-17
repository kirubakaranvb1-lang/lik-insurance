import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Check, Star, X, Loader2 } from 'lucide-react';

const PackagesSection = () => {
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const packages = [
        {
            name: "Student Starter",
            price: "₹499",
            period: "/month",
            features: [
                "Basic Term Life Cover",
                "Accidental Cover",
                "Low Premium Entry Plan",
                "Digital Policy Only",
                "Email Support",
                "Easy Upgrade Option"
            ],
            recommended: false,
            buttonStyle: "bg-gray-100 text-lik-green-dark hover:bg-gray-200"
        },
        {
            name: "Monthly Shield",
            price: "₹1,499",
            period: "/month",
            features: [
                "Basic Life Cover",
                "Accidental Death Benefit",
                "Monthly Renewal",
                "Digital Policy Document",
                "Email & SMS Support"
            ],
            recommended: false,
            buttonStyle: "bg-gray-100 text-lik-green-dark hover:bg-gray-200"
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
                "Free Health Checkup",
                "Cashless Hospital Network"
            ],
            recommended: true,
            buttonStyle: "bg-lik-green-dark text-white hover:bg-[#022c22]" // Deep emerald
        },
        {
            name: "Family Plus",
            price: "₹24,999",
            period: "/year",
            features: [
                "Life Cover for Self + Spouse",
                "Child Education Benefit",
                "Critical Illness Cover",
                "Tax Benefits (80C)",
                "Cashless Hospital Network",
                "Priority Claim Processing"
            ],
            recommended: false,
            buttonStyle: "bg-lik-green text-white hover:bg-lik-green-dark" // Secondary style
        },
        {
            name: "Senior Care Secure",
            price: "₹2,499",
            period: "/month",
            features: [
                "Life + Health Combined Cover",
                "Pre & Post Hospitalization Cover",
                "Annual Health Checkups",
                "Lower Waiting Period",
                "Dedicated Support Line",
                "Simple Claim Process"
            ],
            recommended: false,
            buttonStyle: "bg-gray-100 text-lik-green-dark hover:bg-gray-200"
        },
        {
            name: "Lifetime Legacy",
            price: "₹25 Lakhs",
            period: "(One-time)",
            features: [
                "Whole Life Coverage (up to age 99)",
                "Return of Premium",
                "Wealth Accumulation",
                "Global Medical Cover",
                "Dedicated Relationship Manager",
                "Concierge Claim Support"
            ],
            recommended: false,
            buttonStyle: "bg-gray-100 text-lik-green-dark hover:bg-gray-200"
        }
    ];

    const openModal = (pkg) => {
        setSelectedPackage(pkg);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedPackage(null);
        setFormData({ name: '', mobile: '', email: '' });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const { name, mobile, email } = formData;
        const message = `*New Plan Interest*\n\nPackage: ${selectedPackage.name} (${selectedPackage.price})\n\n*Customer Details:*\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}`;
        const encodedMessage = encodeURIComponent(message);

        const phones = ["8870324290", "8610450069"];

        // Open WhatsApp for both numbers with slight delay
        phones.forEach((phone, index) => {
            setTimeout(() => {
                window.open(`https://wa.me/91${phone}?text=${encodedMessage}`, '_blank');
            }, index * 1000);
        });

        // Simulate API call/loading
        setTimeout(() => {
            setIsSubmitting(false);
            closeModal();
            alert("Thank you! Our team has been notified via WhatsApp.");
        }, 2000);
    };

    return (

        <section id="packages" className="py-24 bg-lik-white relative overflow-hidden font-sans">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-soft-light"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-lik-green-dark mb-4">
                        Insurance Packages
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto font-light">
                        Simple, transparent pricing for every income level. Choose the plan that fits your life.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                    {packages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`
                                relative bg-white rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between group h-full
                                ${pkg.recommended
                                    ? 'shadow-[0_20px_50px_rgba(251,191,36,0.2)] border-2 border-lik-gold z-10 lg:scale-105 transform origin-center'
                                    : 'shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 hover:border-lik-gold/30'
                                }
                            `}
                        >
                            {pkg.recommended && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-lik-gold text-lik-green-dark font-bold px-4 py-1.5 rounded-full text-xs shadow-md uppercase tracking-wider flex items-center gap-2 w-max">
                                    <Star size={12} fill="currentColor" /> RECOMMENDED
                                </div>
                            )}

                            <div>
                                <div className="text-center mb-6 pt-2">
                                    <h3 className="text-xl font-bold mb-3 font-display text-lik-green-dark">
                                        {pkg.name}
                                    </h3>
                                    <div className="flex justify-center items-end text-lik-green-dark">
                                        <span className={`font-bold tracking-tight ${pkg.name.includes('Legacy') ? 'text-3xl' : 'text-4xl'}`}>{pkg.price}</span>
                                        <span className="text-gray-500 font-medium mb-1 ml-1 text-xs">{pkg.period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <div className={`mt-0.5 mr-3 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${pkg.recommended ? 'bg-lik-gold/20 text-lik-green-dark' : 'bg-gray-100 text-gray-500 group-hover:bg-lik-gold/10 group-hover:text-lik-green-dark'}`}>
                                                <Check size={10} strokeWidth={3} />
                                            </div>
                                            <span className="text-gray-600 font-medium text-sm leading-relaxed">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                onClick={() => openModal(pkg)}
                                className={`
                                    w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm hover:shadow-md transform active:scale-95 flex items-center justify-center gap-2
                                    ${pkg.buttonStyle}
                                `}
                            >
                                Choose Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Login / Consultation Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-300"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8">
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold text-lik-green-dark mb-2">Get Started</h3>
                                <p className="text-gray-500 text-sm">
                                    You selected the <span className="font-bold text-lik-emerald">{selectedPackage?.name}</span> plan.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-lik-gold focus:border-transparent transition-all outline-none"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                    <input
                                        type="tel"
                                        name="mobile"
                                        required
                                        pattern="[0-9]{10}"
                                        title="Please enter a valid 10-digit mobile number"
                                        value={formData.mobile}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-lik-gold focus:border-transparent transition-all outline-none"
                                        placeholder="Enter 10-digit mobile number"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email ID</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-lik-gold focus:border-transparent transition-all outline-none"
                                        placeholder="Enter your email"
                                    />
                                </div>

                                <div className="bg-lik-emerald/5 p-3 rounded-lg border border-lik-emerald/10 flex items-start gap-2">
                                    <div className="mt-0.5">
                                        <Check size={14} className="text-lik-green" strokeWidth={3} />
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        Your details are secure. A certified advisor will contact you shortly via WhatsApp.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-lik-green text-white font-bold py-3.5 rounded-lg hover:bg-lik-green-dark transition-colors shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" /> Processing...
                                        </>
                                    ) : (
                                        "Proceed via WhatsApp"
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PackagesSection;
