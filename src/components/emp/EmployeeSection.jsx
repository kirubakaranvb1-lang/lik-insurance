import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import EmployeeCard from './EmployeeCard';

const EmployeeSection = () => {
    const [searchTerm, setSearchTerm] = useState('');

    // Mock Data
    const employees = [
        { id: 1, name: 'Dr. Sarah Smith', initials: 'SS', department: 'Claims Department', specialization: 'Medical Claims, Critical Illness', online: true },
        { id: 2, name: 'James Wilson', initials: 'JW', department: 'Customer Support', specialization: 'Policy Renewals, General Inquiries', online: true },
        { id: 3, name: 'Anita Roy', initials: 'AR', department: 'Sales', specialization: 'Life Insurance Plans, Family Protection', online: false },
        { id: 4, name: 'Michael Chen', initials: 'MC', department: 'Legal', specialization: 'Dispute Resolution, Policy Terms', online: true },
        { id: 5, name: 'Robert Fox', initials: 'RF', department: 'Claims Department', specialization: 'Motor Insurance, Third Party Claims', online: true },
        { id: 6, name: 'Priya Patel', initials: 'PP', department: 'Advisory', specialization: 'Retirement Planning, Wealth Management', online: false },
    ];

    return (
        <div className="max-w-6xl mx-auto mt-12 px-4 mb-20">
            {/* Search Bar */}
            <div className="relative max-w-3xl mx-auto mb-16 px-4">
                <div className="relative group">
                    <div className="absolute inset-0 bg-emp-gold/20 rounded-[30px] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    <div className="relative">
                        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-emp-text-secondary w-5 h-5 group-focus-within:text-emp-dark transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by name, department, or specialization..."
                            className="w-full h-[60px] pl-14 pr-6 rounded-[30px] border border-emp-border bg-white focus:border-emp-dark focus:ring-4 focus:ring-emp-dark/10 outline-none transition shadow-[0_4px_20px_rgba(0,0,0,0.03)] focus:shadow-[0_4px_25px_rgba(31,92,62,0.1)] font-sans text-lg placeholder:text-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Filters Header */}
            <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-8 border-b border-emp-border pb-4">
                <div>
                    <h3 className="text-2xl font-playfair font-bold text-emp-text-primary">Available Employees</h3>
                    <p className="text-sm text-emp-text-secondary mt-1">Connect with our dedicated professionals</p>
                </div>

                <button className="flex items-center space-x-2 text-emp-text-secondary hover:text-emp-dark transition bg-white px-4 py-2 rounded-lg border border-emp-border hover:border-emp-dark mt-4 sm:mt-0">
                    <Filter size={18} />
                    <span className="text-sm font-medium">Filter Results</span>
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {employees.map(emp => (
                    <EmployeeCard key={emp.id} employee={emp} />
                ))}
            </div>
        </div>
    );
};

export default EmployeeSection;
