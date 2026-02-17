import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, Trophy, Award, Medal, Crown } from 'lucide-react';

// Employee Data
const employeesList = [
    { name: "Sivaraj", gender: "boy" },
    { name: "Sudass", gender: "boy" },
    { name: "Kishore", gender: "boy" },
    { name: "Vetri", gender: "boy" },
    { name: "Sudarson", gender: "boy" },
    { name: "Diwakar", gender: "boy" },
    { name: "Santhosh", gender: "boy" },
    { name: "Thulasi", gender: "boy" },
    { name: "Nitin", gender: "boy" },
    { name: "Jeffy", gender: "boy" },
    { name: "Nishant", gender: "boy" },
    { name: "Vijay", gender: "boy" },
    { name: "Prabanjan", gender: "boy" },
    { name: "Yadesh", gender: "boy" },
    { name: "Ranjit", gender: "boy" },
    { name: "Anish", gender: "boy" },
    { name: "Gokul", gender: "boy" },
    { name: "Suthish", gender: "boy" },
    { name: "Esai", gender: "boy" },
    { name: "Vignesh", gender: "boy" },
    { name: "Jeevan", gender: "boy" },
    { name: "Monish", gender: "boy" }
];

const generateEmployees = () => {
    const departments = ["Sales", "Claims", "Customer Success", "Underwriting"];
    const awards = [
        "Hero of the Year", "Employee of the Year", "Best Employee",
        "Hero of the Month", "Hero of the Week", "Rising Star"
    ];

    return employeesList.map((emp, i) => {
        // Deterministic pseudo-random for consistent demos
        const awardIndex = i % awards.length;
        return {
            id: i,
            name: emp.name,
            department: departments[i % departments.length],
            role: "Senior Advisor",
            award: awards[awardIndex],
            date: `202${3 + (i % 3)}`,
            rating: (4.5 + (i * 0.1) % 0.5).toFixed(1),
            likes: 120 + (i * 15),
            // using avatar.iran.liara.run for consistent high-quality 3D avatars
            image: `https://randomuser.me/api/portraits/men/${(i % 99) + 1}.jpg`
        };
    });
};

// Award Badge Color Logic
const getBadgeStyle = (award) => {
    if (award.includes("Year")) return "bg-lik-gold text-lik-green-dark border-lik-gold";
    if (award.includes("Best")) return "bg-lik-green text-white border-lik-green";
    if (award.includes("Month")) return "bg-blue-100 text-blue-800 border-blue-200";
    return "bg-gray-100 text-gray-600 border-gray-200";
};

const getAwardIcon = (award) => {
    if (award.includes("Year")) return <Trophy size={14} className="mr-1" />;
    if (award.includes("Best")) return <Crown size={14} className="mr-1" />;
    if (award.includes("Month")) return <Medal size={14} className="mr-1" />;
    return <Award size={14} className="mr-1" />;
};

const Employees = () => {
    const [activeTab, setActiveTab] = useState("All Awards");
    const allEmployees = useMemo(() => generateEmployees(), []);

    const tabs = [
        "All Awards", "Hero of the Year", "Employee of the Year",
        "Best Employee", "Hero of the Month", "Hero of the Week"
    ];

    const filteredEmployees = useMemo(() => {
        if (activeTab === "All Awards") return allEmployees;
        return allEmployees.filter(emp => emp.award === activeTab);
    }, [activeTab, allEmployees]);

    return (
        <div className="min-h-screen bg-lik-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-7xl mx-auto mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-lik-green-dark mb-4">
                    HeroEMP
                </h1>
                <p className="text-lik-green/70 text-lg max-w-2xl mx-auto">
                    Celebrating excellence, dedication, and the heroes who drive our success every day.
                </p>
            </div>

            <div className="max-w-7xl mx-auto mb-12 overflow-x-auto pb-4 custom-scrollbar">
                <div className="flex justify-center space-x-2 md:space-x-4 min-w-max px-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`
                                px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border
                                ${activeTab === tab
                                    ? "bg-lik-green text-white border-lik-green shadow-lg transform -translate-y-0.5"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-lik-gold/50 hover:text-lik-green hover:bg-lik-gold/5"}
                            `}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto">
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence>
                        {filteredEmployees.map((emp) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                key={emp.id}
                                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-lik-gold/30 transition-all duration-300 group flex flex-col items-center text-center relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-lik-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative mb-4">
                                    <img
                                        src={emp.image}
                                        alt={emp.name}
                                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
                                    />
                                    {/* Star Symbol on Profile Image as requested */}
                                    <div className="absolute -top-1 -right-1 bg-lik-gold text-white rounded-full p-1 shadow-sm border-2 border-white z-10">
                                        <Star size={14} fill="currentColor" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-lik-white border border-gray-100 rounded-full p-1.5 shadow-sm text-lik-gold">
                                        {getAwardIcon(emp.award)}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h3 className="text-xl font-display font-bold text-gray-900 group-hover:text-lik-green transition-colors flex items-center justify-center gap-2">
                                        {emp.name}
                                        <Star size={16} className="text-lik-gold fill-current inline-block" />
                                    </h3>
                                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wide mt-1">
                                        {emp.department} • {emp.role}
                                    </p>
                                </div>

                                <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 flex items-center justify-center border ${getBadgeStyle(emp.award)}`}>
                                    {getAwardIcon(emp.award)}
                                    {emp.award}
                                </div>

                                <div className="w-full h-px bg-gray-100 mb-4"></div>

                                <div className="w-full flex justify-between items-center px-2">
                                    <div className="flex items-center space-x-1 text-gray-700">
                                        <Star size={16} className="text-lik-gold fill-current" />
                                        <span className="font-bold text-sm">{emp.rating}</span>
                                    </div>
                                    <div className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">
                                        {emp.date}
                                    </div>
                                    <div className="flex items-center space-x-1 text-gray-700 group-hover:text-red-500 transition-colors">
                                        <Heart size={16} className="group-hover:fill-current transition-colors" />
                                        <span className="font-bold text-sm">{emp.likes}</span>
                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredEmployees.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        <p>No heroes found in this category yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Employees;
