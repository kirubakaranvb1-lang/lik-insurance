import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, ChevronDown } from 'lucide-react';
import Logo from '../common/Logo';

const Navbar = ({ onOpenLogin }) => {
    const { language, toggleLanguage, t } = useLanguage();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isProfileOpen, setIsProfileOpen] = React.useState(false);

    // Helper for links
    const NavLink = ({ to, children }) => (
        <Link to={to} className="hover:text-lik-gold transition font-medium font-display text-sm uppercase tracking-wider relative group">
            {children}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-lik-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
        </Link>
    );

    return (
        <nav className="bg-lik-emerald/95 backdrop-blur-md text-white sticky top-0 z-50 border-b border-lik-gold/10 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <Logo className="h-10 w-10 text-lik-gold group-hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.5)] transition-all" />
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-xl tracking-wide leading-none text-white">LIK INSURANCE</span>
                            <span className="text-[10px] text-lik-gold tracking-[0.2em] font-sans">LIFE INSURANCE KOMPANY</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-8">
                        <NavLink to="/">{t('home')}</NavLink>
                        <NavLink to="/about">{t('about')}</NavLink>
                        <NavLink to="/products">{t('products')}</NavLink>
                        <NavLink to="/packages">Packages</NavLink>
                        <NavLink to="/employees">HeroEMP</NavLink>
                        <NavLink to="/feedback">Feedback</NavLink>

                        <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-white/10">
                            <button
                                onClick={toggleLanguage}
                                className="px-3 py-1 text-xs border border-lik-gold/30 rounded text-lik-gold hover:bg-lik-gold hover:text-lik-emerald transition font-medium"
                            >
                                {language === 'en' ? 'தமிழ்' : 'EN'}
                            </button>

                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center space-x-2 bg-lik-white/10 hover:bg-lik-white/20 px-4 py-2 rounded-full transition border border-white/5"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-lik-gold text-lik-emerald flex items-center justify-center font-bold text-xs">
                                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                        </div>
                                        <span className="text-sm font-medium font-display">{user.name?.split(' ')[0]}</span>
                                        <ChevronDown size={14} className={`transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-1 text-gray-800 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2">
                                            <div className="px-4 py-3 border-b border-gray-50">
                                                <p className="text-xs text-gray-500">Signed in as</p>
                                                <p className="text-sm font-bold text-lik-emerald truncate">{user.name}</p>
                                            </div>
                                            <Link
                                                to="/customer-settings"
                                                className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-lik-gold transition-colors"
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                Settings
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setIsProfileOpen(false);
                                                    navigate('/');
                                                }}
                                                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                            >
                                                Sign out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <button
                                    onClick={onOpenLogin}
                                    className="flex items-center space-x-2 bg-lik-gold text-lik-emerald px-5 py-2 rounded-full font-bold font-display hover:bg-lik-gold-premium transition shadow-lg shadow-lik-gold/20 hover:shadow-lik-gold/40 transform hover:-translate-y-0.5"
                                >
                                    <User size={18} />
                                    <span>{t('login')}</span>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-lik-gold hover:text-white transition">
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-black border-t border-lik-gold/10 absolute w-full shadow-2xl">
                    <div className="px-4 pt-4 pb-6 space-y-2 text-center">
                        <Link to="/" className="block px-3 py-3 rounded-lg hover:bg-white/5 text-white hover:text-lik-gold transition" onClick={() => setIsMenuOpen(false)}>{t('home')}</Link>
                        <Link to="/about" className="block px-3 py-3 rounded-lg hover:bg-white/5 text-white hover:text-lik-gold transition" onClick={() => setIsMenuOpen(false)}>{t('about')}</Link>
                        <Link to="/products" className="block px-3 py-3 rounded-lg hover:bg-white/5 text-white hover:text-lik-gold transition" onClick={() => setIsMenuOpen(false)}>{t('products')}</Link>
                        <Link to="/packages" className="block px-3 py-3 rounded-lg hover:bg-white/5 text-white hover:text-lik-gold transition" onClick={() => setIsMenuOpen(false)}>Packages</Link>
                        <Link to="/employees" className="block px-3 py-3 rounded-lg hover:bg-white/5 text-white hover:text-lik-gold transition" onClick={() => setIsMenuOpen(false)}>HeroEMP</Link>

                        <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                            <button
                                onClick={() => { toggleLanguage(); setIsMenuOpen(false); }}
                                className="text-center px-3 py-2 border border-lik-gold/30 rounded text-lik-gold hover:bg-lik-gold hover:text-lik-emerald transition text-sm"
                            >
                                {language === 'en' ? 'Switch to Tamil' : 'Change to English'}
                            </button>

                            {user ? (
                                <Link
                                    to="/customer-settings"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="bg-lik-white/10 text-white px-3 py-2 rounded font-medium hover:bg-white/20 transition flex items-center justify-center gap-2"
                                >
                                    <User size={16} />
                                    Profile
                                </Link>
                            ) : (
                                <button
                                    onClick={() => { setIsMenuOpen(false); onOpenLogin(); }}
                                    className="bg-lik-gold text-lik-emerald px-3 py-2 rounded font-bold hover:bg-lik-gold-premium transition text-center"
                                >
                                    {t('login')}
                                </button>
                            )}
                        </div>
                        {user && (
                            <button
                                onClick={() => { logout(); setIsMenuOpen(false); }}
                                className="w-full mt-2 text-red-400 text-sm py-2 hover:bg-red-950/30 rounded"
                            >
                                Sign Out
                            </button>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
