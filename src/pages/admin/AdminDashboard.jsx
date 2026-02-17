import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, Shield, FileText, AlertCircle, TrendingUp, DollarSign } from 'lucide-react';
import { WhatsAppService } from '../../utils/WhatsAppService';

const StatCard = ({ title, value, subtext, icon: Icon, colorClass, trend }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-full hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10`}>
                <Icon className={colorClass.replace('bg-', 'text-')} size={24} />
            </div>
            {trend && (
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {trend > 0 ? '+' : ''}{trend}%
                </span>
            )}
        </div>
        <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{value}</h3>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            {subtext && <p className="text-xs text-gray-400 mt-2">{subtext}</p>}
        </div>
    </div>
);

const AdminDashboard = () => {
    const { allUsers } = useAuth();

    // Mock Data for Dashboard
    const totalPolicies = 1240;
    const pendingClaims = 18;
    const monthlyRevenue = "₹24.5L";

    // Recent Activity - Mock
    const recentActivities = allUsers.slice(0, 5).map(user => ({
        id: user.mobile,
        user: user.name || 'Guest User',
        action: 'Logged In',
        time: user.lastLogin || new Date().toISOString(),
        status: 'success'
    }));

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <StatCard
                    title="Total Customers"
                    value={allUsers.length}
                    subtext="All registered users"
                    icon={Users}
                    colorClass="bg-blue-500 text-blue-500"
                    trend={12}
                />
                <StatCard
                    title="New Logins"
                    value={recentActivities.length} // Just using recent activity count as proxy for 'today'
                    subtext="Today"
                    icon={TrendingUp}
                    colorClass="bg-indigo-500 text-indigo-500"
                    trend={24}
                />
                <StatCard
                    title="Active Policies"
                    value={totalPolicies}
                    subtext="Life & General"
                    icon={Shield}
                    colorClass="bg-lik-green text-lik-green"
                    trend={5}
                />
                <StatCard
                    title="Pending Claims"
                    value={pendingClaims}
                    subtext="Action required"
                    icon={AlertCircle}
                    colorClass="bg-lik-gold text-lik-gold"
                    trend={-2}
                />
                <StatCard
                    title="Revenue"
                    value={monthlyRevenue}
                    subtext="Premium Collected"
                    icon={DollarSign}
                    colorClass="bg-purple-500 text-purple-500"
                    trend={8}
                />
            </div>

            {/* Charts Area (Visual Shell) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Chart Shell */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Revenue Analytics</h3>
                        <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1 outline-none">
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                            <div key={i} className="w-full bg-lik-green/10 rounded-t-lg relative group transition-all hover:bg-lik-green/20" style={{ height: `${h}%` }}>
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}%
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400 font-medium px-2">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                        <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                </div>

                {/* Claims Status Shell */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Claims Status</h3>
                    <div className="space-y-4">
                        {[
                            { label: 'Approved', count: 850, color: 'bg-green-500' },
                            { label: 'Pending', count: 120, color: 'bg-yellow-500' },
                            { label: 'In Review', count: 65, color: 'bg-blue-500' },
                            { label: 'Rejected', count: 45, color: 'bg-red-500' }
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex justify-between text-sm font-medium mb-1">
                                    <span className="text-gray-600">{item.label}</span>
                                    <span className="text-gray-900">{item.count}</span>
                                </div>
                                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${(item.count / 1080) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <button className="w-full py-2 text-lik-green font-semibold text-sm hover:bg-lik-green/5 rounded-lg transition-colors">
                            View All Claims
                        </button>
                    </div>
                </div>
            </div>

            {/* Recent Logins Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900">Recent Customer Logins</h3>
                    <button className="text-lik-gold-premium text-sm font-semibold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Customer</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Time</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentActivities.length > 0 ? recentActivities.map((activity, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{activity.user}</div>
                                        <div className="text-xs text-gray-500">{activity.id}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {new Date(activity.time).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => window.open(WhatsAppService.generateLink(activity.id, WhatsAppService.formatLoginMessage({ name: activity.user, mobile: activity.id })), '_blank')}
                                            className="text-lik-green hover:text-lik-gold font-medium text-sm"
                                        >
                                            Notify
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No recent activity.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
