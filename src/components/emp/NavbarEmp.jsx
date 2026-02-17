import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import Logo from '../common/Logo';

const NavbarEmp = ({ onOpenLogin }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const NavLink = ({ to, children }) => (
        <Link to={to} className="text-emp-text-primary hover:text-emp-primary transition font-medium font-sans text-sm relative group">
            {children}
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emp-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
        </Link>
    );

    return (
        <nav className="bg-emp-sage sticky top-0 z-50 h-[70px] shadow-[0_2px_8px_rgba(0,0,0,0.05)] border-b border-emp-border/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                <div className="flex items-center justify-between h-full">

                    {/* Left: Shield logo + LIK text */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <Logo className="h-10 w-10 text-emp-gold group-hover:drop-shadow-md transition-all" />
                        <div className="flex flex-col">
                            <span className="font-playfair font-bold text-xl tracking-wide leading-none text-emp-primary">LIK INSURANCE</span>
                            <span className="text-[10px] text-emp-gold tracking-[0.2em] font-sans font-bold">LIFE INSURANCE KOMPANY</span>
                        </div>
                    </Link>

                    {/* Center: Menu */}
                    <div className="hidden lg:flex items-center space-x-8">
                        <NavLink to="/">Home</NavLink>
                        {/* Dropdown for Insurance would be here, simplifying for now */}
                        <NavLink to="/products">Insurance</NavLink>
                        <NavLink to="/packages">Packages</NavLink>
                        <NavLink to="/about">About Us</NavLink>
                        <NavLink to="/contact">Contact</NavLink>
                        <NavLink to="/employees">HeroEMP</NavLink>
                        <NavLink to="/feedback">Feedback</NavLink>
                    </div>

                    {/* Right: Customer Login Button */}
                    <div className="hidden lg:flex items-center">
                        <button
                            onClick={onOpenLogin}
                            className="px-6 py-2 rounded-[24px] border border-emp-dark text-emp-dark font-medium hover:bg-emp-dark hover:text-white transition-colors duration-300 shadow-sm"
                        >
                            Customer Login
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-emp-primary">
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-emp-sage border-t border-emp-border absolute w-full shadow-xl">
                    <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col items-center">
                        <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">Home</Link>
                        <Link to="/products" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">Insurance</Link>
                        <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">Packages</Link>
                        <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">About Us</Link>
                        <Link to="/employees" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">HeroEMP</Link>
                        <Link to="/feedback" onClick={() => setIsMenuOpen(false)} className="text-emp-text-primary">Feedback</Link>
                        <button
                            onClick={() => { setIsMenuOpen(false); onOpenLogin(); }}
                            className="px-6 py-2 rounded-[24px] border border-emp-dark text-emp-dark font-medium hover:bg-emp-dark hover:text-white transition-colors duration-300 w-full"
                        >
                            Customer Login
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavbarEmp;
