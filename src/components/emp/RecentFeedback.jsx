import React from 'react';
import { Clock, MessageSquare, ChevronRight } from 'lucide-react';

const RecentFeedback = () => {
    const feedbacks = [
        { id: 'TKT-1024', category: 'Complaint', subject: 'Delay in claim processing', status: 'Open', date: '2 mins ago', details: 'I submitted my documents 3 days ago but...' },
        { id: 'TKT-1023', category: 'Suggestion', subject: 'Mobile app dark mode', status: 'In Progress', date: '1 hour ago', details: 'It would be great to have a dark theme...' },
        { id: 'TKT-1022', category: 'Question', subject: 'Policy maturity benefits', status: 'Resolved', date: '1 day ago', details: 'Can you explain the maturity calculation...' },
        { id: 'TKT-1021', category: 'Question', subject: 'Premium payment issue', status: 'Resolved', date: '2 days ago', details: 'My payment was deducted twice...' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Open': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Resolved': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-12 px-4 mb-20">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-2xl font-playfair font-bold text-emp-text-primary px-2">Recent Community Feedback</h3>
                    <p className="text-emp-text-secondary px-2 mt-1">See what others are saying and our responses</p>
                </div>
                <div className="hidden sm:block">
                    <select className="bg-white border border-emp-border rounded-lg px-4 py-2 text-sm outline-none focus:border-emp-dark text-emp-text-primary cursor-pointer">
                        <option>All Status</option>
                        <option>Open</option>
                        <option>Resolved</option>
                    </select>
                </div>
            </div>

            <div className="space-y-4">
                {feedbacks.map((item) => (
                    <div key={item.id} className="bg-white rounded-[16px] p-6 border border-emp-border shadow-sm hover:shadow-md transition flex flex-col sm:flex-row justify-between sm:items-center gap-4 group cursor-pointer">
                        <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(item.status)} uppercase tracking-wider`}>
                                    {item.status}
                                </span>
                                <span className="text-xs text-emp-text-secondary font-mono bg-gray-50 px-2 py-1 rounded border border-gray-100">{item.id}</span>
                                <span className="text-xs text-emp-text-secondary flex items-center">
                                    <Clock size={12} className="mr-1" /> {item.date}
                                </span>
                            </div>
                            <h4 className="font-bold text-lg text-emp-text-primary mb-1 group-hover:text-emp-dark transition-colors">{item.subject}</h4>
                            <p className="text-sm text-emp-text-secondary mb-2">{item.category}</p>
                            <p className="text-sm text-gray-500 line-clamp-1">{item.details}</p>
                        </div>
                        <div className="flex items-center sm:pl-4 sm:border-l sm:border-emp-border/50">
                            <button className="flex items-center text-sm font-bold text-emp-dark group-hover:underline opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
                                <span>View Details</span>
                                <ChevronRight size={16} className="ml-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center">
                <button className="text-emp-dark font-medium hover:underline">View All Feedback</button>
            </div>
        </div>
    );
};

export default RecentFeedback;
