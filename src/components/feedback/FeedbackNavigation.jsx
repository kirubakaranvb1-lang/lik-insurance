import React from 'react';
import { Send, Phone, MessageCircle } from 'lucide-react';

const FeedbackNavigation = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'give-feedback', label: 'Give Feedback / Ask', icon: Send },
        { id: 'talk-employee', label: 'Talk to an Employee', icon: Phone },
        { id: 'recent-feedback', label: 'Recent Feedback', icon: MessageCircle },
    ];

    return (
        <div className="max-w-4xl mx-auto mb-8 px-4">
            <div className="bg-white rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.05)] p-4 md:p-6">
                <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 border-b border-gray-100 md:border-none pb-4 md:pb-0">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    group relative flex items-center space-x-3 px-6 py-3 rounded-lg transition-all duration-300 w-full md:w-auto justify-center
                                    ${isActive ? 'bg-lik-green/5 text-lik-green' : 'text-gray-500 hover:bg-gray-50'}
                                `}
                            >
                                <Icon
                                    size={20}
                                    className={`transition-colors duration-300 ${isActive ? 'text-lik-green' : 'text-gray-400 group-hover:text-gray-600'}`}
                                />
                                <span className={`font-poppins font-semibold text-sm md:text-base ${isActive ? 'text-lik-green' : 'text-gray-500 group-hover:text-gray-700'}`}>
                                    {tab.label}
                                </span>

                                {/* Bottom Border / Underline Animation for Active State */}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-lik-gold rounded-t-sm transform translate-y-4 md:translate-y-6"></span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default FeedbackNavigation;
