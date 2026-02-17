import React from 'react';
import CommandEmp from '../components/home/CommandEmp'; // Reusing the component

const Feedback = () => {
    return (
        <div className="pt-10 pb-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header removed as per request */}
            </div>
            <CommandEmp />
        </div>
    );
};

export default Feedback;
