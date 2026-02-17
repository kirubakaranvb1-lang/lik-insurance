import React from 'react';
import { FileBarChart, PieChart, TrendingUp } from 'lucide-react';

const AdminReports = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-500">Deep dive into business performance.</p>
                </div>
            </div>

            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileBarChart size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Reports Module</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                    Generate comprehensive PDF/Excel reports for monthly revenue, customer growth, and claim ratios. Custom date range filtering will be supported.
                </p>
            </div>
        </div>
    );
};

export default AdminReports;
