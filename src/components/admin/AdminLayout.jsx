import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Users, FileText, ShieldAlert, CreditCard,
    UserCog, FileBarChart, Bell, Settings, LogOut, Search, Menu, X, Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AdminLogin from '../../pages/admin/AdminLogin';

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const { logoutAdmin, adminUser } = useAuth(); // Log out admin, not user

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    const handleLogout = () => {
        logoutAdmin();
        navigate('/admin-lik'); // Redirect to login page inside admin route (which will show AdminLogin)
    };

    const navItems = [
        { path: '/admin-lik/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin-lik/customers', icon: Users, label: 'Customers' },
        { path: '/admin-lik/policies', icon: FileText, label: 'Insurance Plans' },
        { path: '/admin-lik/applications', icon: UserCog, label: 'Applications' }, // Using UserCog temporarily for Applications or FileText
        { path: '/admin-lik/payments', icon: CreditCard, label: 'Payments' },
        { path: '/admin-lik/claims', icon: ShieldAlert, label: 'Claims' },

    ];

    // Protect Admin Route
    if (!adminUser) {
        return <AdminLogin />;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 bg-lik-green-dark text-white w-64 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:relative lg:translate-x-0 flex flex-col shadow-2xl`}
            >
                {/* Logo Area */}
                <div className="h-16 flex items-center px-6 border-b border-lik-green-dark/50 bg-lik-emerald">
                    <Shield className="text-lik-gold w-8 h-8 mr-3" />
                    <span className="text-xl font-display font-bold text-white tracking-wide">Admin LIK</span>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                    ? 'bg-lik-gold text-lik-green-dark font-bold shadow-lg'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                <item.icon size={20} className={`${isActive ? 'text-lik-green-dark' : 'text-gray-400 group-hover:text-lik-gold'}`} />
                                <span className="ml-3 font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="p-4 border-t border-lik-green-dark/50 bg-lik-emerald/50">
                    <div className="space-y-1">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center px-4 py-2.5 text-red-300 hover:text-red-200 hover:bg-red-500/10 rounded-lg transition-colors mt-2"
                        >
                            <LogOut size={18} className="mr-3" />
                            <span>Logout</span>
                        </button>
                    </div>
                    <div className="mt-4 flex items-center px-2">
                        <div className="w-8 h-8 rounded-full bg-lik-gold/20 flex items-center justify-center text-lik-gold font-bold text-xs border border-lik-gold/30">
                            {adminUser.username.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="ml-3">
                            <p className="text-sm font-medium text-white capitalize">{adminUser.username}</p>
                            <p className="text-xs text-gray-400">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm relative z-40">
                    <div className="flex items-center">
                        <button
                            onClick={toggleSidebar}
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden mr-4"
                        >
                            <Menu size={24} />
                        </button>

                        {/* Global Search */}
                        <div className="relative hidden md:block w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search customers, policies, claims..."
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-gold/50 focus:border-lik-gold outline-none transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-200 mx-2"></div>
                        <span className="text-sm font-medium text-lik-green-dark hidden sm:block">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-gray-50">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden glass-blur"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
};

export default AdminLayout;
