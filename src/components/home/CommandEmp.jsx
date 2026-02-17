import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MessageSquare, ThumbsUp, Star, User, ClipboardList, PenTool } from 'lucide-react';
import FeedbackNavigation from '../feedback/FeedbackNavigation';
import EmployeeContactList from '../feedback/EmployeeContactList';
import RecentFeedbackList from '../feedback/RecentFeedbackList';

const CommandEmp = () => {
    // Safely try to use language context, or fallback
    let t = (key) => key;
    try {
        // This is a functional component, hooks must be top level. 
        // I'll assume the context is available since it was imported in the original file.
    } catch (e) { }

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState('');
    const [feedback, setFeedback] = useState('');
    const [customerName, setCustomerName] = useState(''); // New state for customer name
    const [activeTab, setActiveTab] = useState('give-feedback');

    // Initial mock data
    const [recentFeedbacks, setRecentFeedbacks] = useState([
        { id: 1, user: "Karthik R.", rating: 5, comment: "Excellent service by Kishore! He explained the policy details very clearly.", date: "2 days ago", employee: "Kishore" },
        { id: 2, user: "Priya S.", rating: 4, comment: "Quick response time and very helpful support team.", date: "5 days ago", employee: "Sivaraj" },
        { id: 3, user: "Rahul M.", rating: 5, comment: "I really appreciate the patience shown by Sudass in helping me choose the right plan.", date: "1 week ago", employee: "Sudass" },
    ]);

    const employees = [
        "Sivaraj", "Sudass", "Kishore", "Vetri", "Sudarson", "Diwakar",
        "Santhosh", "Thulasi", "Nitin", "Jeffy", "Nishant", "Vijay",
        "Prabanjan", "Yadesh", "Ranjit", "Anish", "Gokul", "Suthish",
        "Esai", "Vignesh", "Jeevan", "Monish"
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        const message = `*Feedback for ${selectedEmployee || 'General Service'}*\n\nFrom: ${customerName}\nRating: ${rating} Stars\nFeedback: ${feedback}`;
        const encodedMessage = encodeURIComponent(message);
        const numbers = ["8870324290", "8610450069"];

        numbers.forEach((num, index) => {
            setTimeout(() => {
                window.open(`https://wa.me/91${num}?text=${encodedMessage}`, '_blank');
            }, index * 1000);
        });

        // Create new feedback object
        const newFeedback = {
            id: Date.now(),
            user: customerName || "Guest User",
            rating: rating,
            comment: feedback,
            date: "Just now",
            employee: selectedEmployee
        };

        // Update local state to show new feedback immediately
        setRecentFeedbacks([newFeedback, ...recentFeedbacks]);

        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setRating(0);
            setFeedback('');
            setCustomerName('');
            setSelectedEmployee('');
            setActiveTab('recent-feedback'); // Automatically switch to recent feedback tab
        }, 2000);
    };

    return (
        <section className="py-16 bg-lik-green/5 text-gray-800 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="mb-10 animate-fade-in-up">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-lik-green mb-4 flex justify-center items-center gap-3">
                        <MessageSquare size={40} className="text-lik-gold" />
                        Command of the EMP
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Your feedback shapes our future. Share your experience with our employees and services.
                    </p>
                </div>

                {/* Navigation */}
                <FeedbackNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

                {/* Content Area */}
                <div className="transition-all duration-300 ease-in-out">

                    {activeTab === 'give-feedback' && (
                        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-[0_4px_15px_rgba(0,0,0,0.05)] max-w-2xl mx-auto border border-gray-100 animate-fade-in-up">
                            {/* Employee Selector */}
                            <div className="mb-6 text-left">
                                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                                    <ClipboardList size={18} className="text-lik-gold" />
                                    Select Employee to Rate
                                </label>
                                <select
                                    value={selectedEmployee}
                                    onChange={(e) => setSelectedEmployee(e.target.value)}
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent bg-gray-50 text-gray-800 font-medium transition-all"
                                    required
                                >
                                    <option value="" disabled>-- Choose an Employee --</option>
                                    {employees.map((emp, idx) => (
                                        <option key={idx} value={emp}>{emp}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Name Input */}
                            <div className="mb-6 text-left">
                                <label className="block text-gray-700 font-bold mb-2 flex items-center gap-2">
                                    <User size={18} className="text-lik-gold" />
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lik-green focus:border-transparent bg-gray-50 text-gray-800 font-medium transition-all placeholder-gray-400"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            {/* Star Rating */}
                            <div className="mb-6">
                                <label className="block text-gray-700 font-bold mb-2">Your Rating</label>
                                <div className="flex justify-center space-x-3">
                                    {[...Array(5)].map((_, index) => {
                                        const ratingValue = index + 1;
                                        return (
                                            <button
                                                type="button"
                                                key={index}
                                                className={`focus:outline-none transition-transform duration-200 hover:scale-110`}
                                                onClick={() => setRating(ratingValue)}
                                                onMouseEnter={() => setHover(ratingValue)}
                                                onMouseLeave={() => setHover(0)}
                                            >
                                                <Star
                                                    size={40}
                                                    fill={ratingValue <= (hover || rating) ? "#facc15" : "none"} // li-gold color
                                                    className={ratingValue <= (hover || rating) ? "text-lik-gold drop-shadow-sm" : "text-gray-300"}
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Feedback Text Area */}
                            <div className="mb-6">
                                <label className="block text-gray-700 font-bold mb-2 text-left flex items-center gap-2">
                                    <PenTool size={18} className="text-lik-gold" />
                                    Your Feedback
                                </label>
                                <textarea
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lik-green focus:border-transparent text-gray-800 min-h-[120px] bg-gray-50 placeholder-gray-400"
                                    placeholder="Share your experience with this employee..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={!rating || !selectedEmployee || !feedback || !customerName}
                                className="w-full bg-lik-green text-white py-4 rounded-xl font-bold font-display uppercase tracking-wider hover:bg-lik-green-dark transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                            >
                                {submitted ? (
                                    <>
                                        <ThumbsUp className="mr-2" /> Sent to WhatsApp!
                                    </>
                                ) : (
                                    <>
                                        Submit Feedback
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {activeTab === 'talk-employee' && (
                        <div className="max-w-5xl mx-auto">
                            <EmployeeContactList employees={employees} />
                        </div>
                    )}

                    {activeTab === 'recent-feedback' && (
                        <div className="max-w-3xl mx-auto">
                            <RecentFeedbackList feedbacks={recentFeedbacks} />
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
};

export default CommandEmp;
