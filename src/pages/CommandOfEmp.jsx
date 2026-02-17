import React, { useState } from 'react';
import NavbarEmp from '../components/emp/NavbarEmp';
import EmpHero from '../components/emp/EmpHero';
import EmpTabs from '../components/emp/EmpTabs';
import FeedbackForm from '../components/emp/FeedbackForm';
import EmployeeSection from '../components/emp/EmployeeSection';
import RecentFeedback from '../components/emp/RecentFeedback';
import Footer from '../components/layout/Footer';

const CommandOfEmp = ({ onOpenLogin }) => {
    const [activeTab, setActiveTab] = useState('employee'); // Default active as per requirements


    // Using Auth context for login functionality
    // Note: The main App.jsx usually handles the login modal state globally,
    // but since this page has its own navbar with login button, we might need local state
    // or pass handleOpenLogin from props if we were routing through App.jsx differently.
    // However, App.jsx renders this as a route. 
    // Ideally we should use a layout component or context to trigger the global login modal.
    // BUT, for now, I'll implement a local modal trigger or just reuse the existing specific navbar login prop.

    return (
        <div className="min-h-screen bg-emp-light font-sans text-emp-text-primary">
            <NavbarEmp onOpenLogin={onOpenLogin} />

            <main>
                <EmpHero />
                <EmpTabs activeTab={activeTab} onTabChange={setActiveTab} />

                <div className="pb-20 animate-fade-in min-h-[500px]">
                    {activeTab === 'feedback' && <FeedbackForm />}
                    {activeTab === 'employee' && <EmployeeSection />}
                    {activeTab === 'recent' && <RecentFeedback />}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CommandOfEmp;
