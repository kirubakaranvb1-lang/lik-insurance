import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Star, Trophy, Award, User } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroEmp = () => {
    const { t } = useLanguage();

    const employeeNames = [
        "Sivaraj", "Sudass", "Kishore", "Vetri", "Sudarson", "Diwakar",
        "Santhosh", "Thulasi", "Nitin", "Jeffy", "Nishant", "Vijay",
        "Prabanjan", "Yadesh", "Ranjit", "Anish", "Gokul", "Suthish",
        "Esai", "Vignesh", "Jeevan", "Monish"
    ];

    const heroes = employeeNames.map(name => ({
        name: name,
        title: "Star Performer",
        role: "Insurance Advisor"
    }));

    return (
        <section id="hero-emp" className="py-16 bg-lik-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-lik-green-dark mb-4 flex justify-center items-center gap-3">
                        <Trophy className="text-lik-gold" size={48} />
                        <span>{t('heroEmp') || "Our Heroes"}</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Celebrating our dedicated team members who go above and beyond to serve you.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {heroes.map((hero, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-xl p-6 shadow-md border border-lik-gold/20 relative overflow-hidden group hover:border-lik-gold transition-all"
                        >
                            <div className="absolute top-0 right-0 bg-lik-gold text-lik-green-dark px-3 py-1 rounded-bl-lg font-bold text-xs flex items-center gap-1">
                                <Star size={12} fill="currentColor" />
                                Star
                            </div>

                            <div className="mb-4 mx-auto w-20 h-20 rounded-full flex items-center justify-center border-2 border-lik-gold/30 group-hover:border-lik-gold group-hover:scale-105 transition-all overflow-hidden">
                                <img
                                    src={`https://randomuser.me/api/portraits/men/${(index % 99) + 1}.jpg`}
                                    alt={hero.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <h3 className="text-lg font-bold text-lik-green-dark font-display mb-1">{hero.name}</h3>
                            <p className="text-gray-500 text-sm mb-3">{hero.role}</p>

                            <div className="flex justify-center space-x-1 text-lik-gold">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" className="drop-shadow-sm" />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroEmp;
