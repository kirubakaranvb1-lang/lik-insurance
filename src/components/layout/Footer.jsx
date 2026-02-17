import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Phone, MapPin, Mail, MessageCircle } from 'lucide-react';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-lik-green-dark text-lik-gold-light py-10 border-t-4 border-lik-gold">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Company Info */}
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">LIK INSURANCE</h3>
                    <p className="mb-4 text-sm opacity-90">
                        {t('heroSubtitle')}
                    </p>
                    <div className="flex items-center space-x-2 text-white">
                        <MessageCircle size={20} />
                        <span className="font-bold">8870324290 & 8610450069</span>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-lik-gold transition">{t('home')}</a></li>
                        <li><a href="#about" className="hover:text-lik-gold transition">{t('about')}</a></li>
                        <li><a href="#products" className="hover:text-lik-gold transition">{t('products')}</a></li>
                        <li><a href="#hero-emp" className="hover:text-lik-gold transition">{t('heroEmp')}</a></li>
                    </ul>
                </div>

                {/* Contact & Location */}
                <div>
                    <h4 className="text-lg font-bold text-white mb-4">{t('contact')}</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start space-x-2">
                            <MapPin size={18} className="mt-1 flex-shrink-0" />
                            <span>
                                Near Velammal Engineering College,<br />
                                Ambattur-Redhills Road, Chennai – 66,<br />
                                Thiruvallur District, Tamil Nadu.
                            </span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Phone size={18} />
                            <span>8870324290 / 861 045 0069</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <span className="font-bold">{t('departmentManager')}:</span> <span>Kishore</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <span className="font-bold">{t('employeeManager')}:</span> <span>Kirubakaran R R</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="mt-8 pt-8 border-t border-lik-green text-center text-sm opacity-70">
                &copy; {new Date().getFullYear()} LIK Insurance Kompany. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
