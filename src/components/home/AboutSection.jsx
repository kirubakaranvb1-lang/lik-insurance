import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Shield, Users, Award } from 'lucide-react';

const AboutSection = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-20 bg-lik-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-lik-green mb-6">{t('about')} LIK</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        "Transparency is our biggest selling point." At Life Insurance Kompany (LIK), we believe in securing futures with honesty, speed, and integrity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-lik-gold transform rotate-3 rounded-2xl opacity-20"></div>
                        <img
                            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600"
                            alt="Team Meeting"
                            className="relative rounded-2xl shadow-xl z-10 w-full"
                        />
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <div className="bg-lik-gold-light p-3 rounded-full text-lik-green">
                                <Shield size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-lik-green-dark mb-2">Trusted Protection</h3>
                                <p className="text-gray-600">
                                    Providing Life, Health, and General Insurance solutions tailored to every income group.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="bg-lik-gold-light p-3 rounded-full text-lik-green">
                                <Users size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-lik-green-dark mb-2">Leadership Team</h3>
                                <p className="text-gray-600">
                                    <span className="font-bold d-block">Department Manager:</span> Kishore<br />
                                    <span className="font-bold d-block">Employee Manager:</span> Kirubakaran R R
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="bg-lik-gold-light p-3 rounded-full text-lik-green">
                                <Award size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-lik-green-dark mb-2">Customer First</h3>
                                <p className="text-gray-600">
                                    Our "HeroEMP" program ensures you are served by motivated, rewarded, and top-tier professionals.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
