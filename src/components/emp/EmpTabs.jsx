import React from 'react';

const EmpTabs = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'feedback', label: 'Give Feedback / Ask' },
        { id: 'employee', label: 'Talk to an Employee' },
        { id: 'recent', label: 'Recent Feedback' }
    ];

    return (
        <div className="bg-white border-b border-emp-border sticky top-[70px] z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex space-x-4 md:space-x-8 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`
                                py-4 px-2 text-[15px] md:text-[16px] transition-all duration-300 border-b-[3px] whitespace-nowrap outline-none
                                ${activeTab === tab.id
                                    ? 'border-emp-dark text-emp-dark font-bold'
                                    : 'border-transparent text-emp-text-secondary hover:text-emp-primary font-medium'}
                            `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EmpTabs;
