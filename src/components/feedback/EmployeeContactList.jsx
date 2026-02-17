import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const EmployeeContactList = ({ employees }) => {
    // Mock phone numbers for demo purposes, in a real app these would come from the API/backend
    const getPhoneNumber = (name) => {
        // Consistent hashing for demo phone numbers
        const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        return `91${9000000000 + (hash % 1000000000)}`;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
            {employees.map((emp, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300">
                    <div className="w-16 h-16 bg-lik-green/10 rounded-full flex items-center justify-center mb-4 text-lik-green font-bold text-xl">
                        {emp.charAt(0)}
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{emp}</h3>
                    <p className="text-sm text-gray-500 mb-4">Insurance Advisor</p>

                    <div className="flex space-x-3 w-full mt-auto">
                        <a
                            href={`tel:${getPhoneNumber(emp)}`}
                            className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium gap-2 border border-gray-200"
                        >
                            <Phone size={16} />
                            Call
                        </a>
                        <a
                            href={`https://wa.me/${getPhoneNumber(emp)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium gap-2 border border-green-200"
                        >
                            <MessageCircle size={16} />
                            WhatsApp
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EmployeeContactList;
