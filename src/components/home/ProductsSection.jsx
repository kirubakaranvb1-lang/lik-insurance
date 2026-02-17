import React from 'react';
import {
    Heart, Activity, Car, Home, Plane, Briefcase,
    Shield, ShieldCheck, Umbrella, Users, Zap, Briefcase as BriefcaseIcon
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ProductsSection = () => {
    const { t } = useLanguage();

    const categories = [
        {
            id: "Life",
            label: "Life Insurance",
            subtitle: "Secure your family's future with our comprehensive life plans.",
            icon: <Heart className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "Term Life",
                    desc: "Pure protection for a specific period (most affordable).",
                },
                {
                    name: "Whole Life",
                    desc: "Coverage for your entire lifetime with cash value accumulation.",
                },
                {
                    name: "Endowment",
                    desc: "Life cover + Savings. Lump sum amount on maturity.",
                },
                {
                    name: "ULIPs",
                    desc: "Unit Linked Insurance Plans. Insurance + Investment market linked.",
                }
            ]
        },
        {
            id: "Health",
            label: "Health Insurance",
            subtitle: "Comprehensive medical coverage for you and your loved ones.",
            icon: <Activity className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "Individual Health",
                    desc: "Personalized health cover for medical expenses.",
                },
                {
                    name: "Family Floater",
                    desc: "Single sum insured covers your entire family.",
                },
                {
                    name: "Senior Citizen",
                    desc: "Specialized care for ages 60+ with critical benefits.",
                },
                {
                    name: "Critical Illness",
                    desc: "Lump sum payout for serious ailments like Cancer, Heart Attack.",
                }
            ]
        },
        {
            id: "Motor",
            label: "Motor Insurance",
            subtitle: "Drive with confidence knowing your vehicle is protected.",
            icon: <Car className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "Two Wheeler",
                    desc: "Mandatory third-party + own damage cover for bikes.",
                },
                {
                    name: "Car Insurance",
                    desc: "Comprehensive protection against accidents and theft.",
                },
                {
                    name: "Commercial Vehicle",
                    desc: "Coverage for taxis, trucks, and business fleets.",
                }
            ]
        },
        {
            id: "Travel",
            label: "Travel Insurance",
            subtitle: "Explore the world worry-free with our travel protection.",
            icon: <Plane className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "Domestic Travel",
                    desc: "Cover for delays and baggage loss within India.",
                },
                {
                    name: "International Travel",
                    desc: "Medical & trip cancellation cover for trips abroad.",
                },
                {
                    name: "Student Travel",
                    desc: "Tailored for students studying in foreign universities.",
                }
            ]
        },
        {
            id: "Home",
            label: "Home Insurance",
            subtitle: "Protect your dream home and valuable possessions.",
            icon: <Home className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "Structure Cover",
                    desc: "Protects the physical building from fire, storms, etc.",
                },
                {
                    name: "Contents Cover",
                    desc: "Insures furniture, electronics, and valuables inside.",
                },
                {
                    name: "Comprehensive",
                    desc: "All-in-one protection for structure and contents.",
                }
            ]
        },
        {
            id: "Business",
            label: "Business Insurance",
            subtitle: " safeguarded growth tailored for your enterprise needs.",
            icon: <BriefcaseIcon className="w-8 h-8 text-lik-emerald" />,
            packages: [
                {
                    name: "SME Insurance",
                    desc: "Package policy for small and medium enterprises.",
                },
                {
                    name: "Shop & Office",
                    desc: "Covers burglary, fire, and money in transit.",
                },
                {
                    name: "Liability Insurance",
                    desc: "Public and product liability coverage for businesses.",
                }
            ]
        }
    ];

    return (
        <section id="products" className="py-24 bg-white font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-lik-green-dark mb-6 tracking-tight">
                        Our Insurance Products
                    </h2>
                    <p className="text-gray-500 text-lg font-light leading-relaxed">
                        Explore our wide range of insurance solutions designed to protect what matters most to you.
                    </p>
                </div>

                <div className="space-y-12">
                    {categories.map((category) => (
                        <div key={category.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                            {/* Category Header */}
                            <div className="bg-lik-green-dark p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl md:rounded-3xl border border-white/10 shadow-inner">
                                    <div className="bg-white p-3 rounded-xl md:rounded-2xl">
                                        {React.cloneElement(category.icon, { className: "w-8 h-8 md:w-10 md:h-10 text-lik-green-dark" })}
                                    </div>
                                </div>
                                <div className="text-left">
                                    <h3 className="text-2xl md:text-3xl font-bold text-lik-gold font-display mb-2">
                                        {category.label}
                                    </h3>
                                    <p className="text-lik-white/80 text-sm md:text-base font-medium max-w-2xl leading-relaxed">
                                        {category.subtitle}
                                    </p>
                                </div>
                            </div>

                            {/* Packages Grid */}
                            <div className="p-8 md:p-10 bg-gray-50/50">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {category.packages.map((pkg, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-lik-gold/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col"
                                        >
                                            <div className="mb-4">
                                                <h4 className="text-lg font-bold text-lik-green-dark mb-2 group-hover:text-lik-emerald transition-colors font-display">
                                                    {pkg.name}
                                                </h4>
                                                <div className="w-10 h-1 bg-lik-gold/30 rounded-full group-hover:w-16 transition-all duration-300"></div>
                                            </div>
                                            <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                                                {pkg.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;
