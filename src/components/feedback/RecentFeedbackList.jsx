import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

const RecentFeedbackList = ({ feedbacks }) => {
    return (
        <div className="space-y-4 animate-fade-in-up">
            {feedbacks.map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                                {item.user.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{item.user}</h4>
                                <p className="text-xs text-gray-500">{item.date}</p>
                            </div>
                        </div>
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} fill={i < item.rating ? "currentColor" : "none"} className={i < item.rating ? "" : "text-gray-300"} />
                            ))}
                        </div>
                    </div>

                    <div className="text-gray-600 italic border-l-4 border-lik-green/20 pl-12 py-2 bg-gray-50 rounded-r-lg mb-3">
                        "{item.comment}"
                    </div>

                    <div className="flex justify-end items-center text-xs text-gray-400 gap-1">
                        <MessageSquare size={14} />
                        <span>Feedback for <span className="font-semibold text-lik-green">{item.employee}</span></span>
                    </div>
                </div>
            ))}
            <div className="text-center mt-6">
                <button className="text-lik-green hover:text-lik-green-dark font-medium text-sm underline decoration-2 underline-offset-4 decoration-lik-gold/50 hover:decoration-lik-gold transition-all">
                    View All Feedback
                </button>
            </div>
        </div>
    );
};

export default RecentFeedbackList;
