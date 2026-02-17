import React, { useState } from 'react';
import { Upload, Send, CheckCircle } from 'lucide-react';

const FeedbackForm = () => {
    const [status, setStatus] = useState('idle'); // idle, submitting, success
    const [ticketId, setTicketId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API
        setTimeout(() => {
            setTicketId(`TKT-${Math.floor(Math.random() * 10000)}`);
            setStatus('success');
        }, 1500);
    };

    if (status === 'success') {
        return (
            <div className="bg-white rounded-2xl p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] max-w-2xl mx-auto mt-8 animate-fade-in-up border border-emp-border">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-playfair font-bold text-emp-text-primary mb-2">Feedback Submitted!</h3>
                <p className="text-emp-text-secondary mb-6">Your ticket has been created successfully.</p>
                <div className="bg-emp-sage p-4 rounded-lg inline-block mb-6 border border-emp-border">
                    <span className="text-sm text-emp-text-secondary block mb-1">Ticket ID</span>
                    <span className="block text-2xl font-bold text-emp-dark font-mono">{ticketId}</span>
                </div>
                <button onClick={() => setStatus('idle')} className="block w-full sm:w-auto mx-auto px-8 py-3 bg-emp-dark text-white rounded-lg hover:bg-emp-primary transition shadow-lg hover:shadow-xl font-medium">
                    Submit Another
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto mt-12 px-4 mb-20 fade-in">
            <div className="bg-white rounded-[16px] p-6 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-emp-border">
                <div className="mb-8 border-b border-emp-border pb-6">
                    <h2 className="text-3xl font-playfair font-bold text-emp-text-primary mb-2">Submit Your Feedback</h2>
                    <p className="text-emp-text-secondary">We value your input. Please fill out the form below.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-emp-text-primary mb-2">Category</label>
                            <div className="relative">
                                <select className="w-full h-[52px] rounded-lg border border-emp-border px-4 focus:border-emp-dark focus:ring-1 focus:ring-emp-dark bg-white outline-none transition appearance-none text-emp-text-primary">
                                    <option>General Question</option>
                                    <option>Complaint</option>
                                    <option>Suggestion</option>
                                    <option>Insurance Claim</option>
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                    <svg className="w-4 h-4 text-emp-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-emp-text-primary mb-2">Subject</label>
                            <input
                                type="text"
                                placeholder="Brief summary"
                                className="w-full h-[52px] rounded-lg border border-emp-border px-4 focus:border-emp-dark focus:ring-1 focus:ring-emp-dark outline-none transition text-emp-text-primary placeholder:text-gray-400"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-emp-text-primary mb-2">Message</label>
                        <textarea
                            rows="6"
                            placeholder="Describe your feedback or question in detail..."
                            className="w-full rounded-lg border border-emp-border p-4 focus:border-emp-dark focus:ring-1 focus:ring-emp-dark outline-none transition resize-none text-emp-text-primary placeholder:text-gray-400"
                            required
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-emp-text-primary mb-2">Attachments (Optional)</label>
                        <div className="border-2 border-dashed border-emp-border rounded-xl p-8 text-center hover:bg-emp-sage/30 transition cursor-pointer group">
                            <div className="w-12 h-12 bg-emp-light rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white transition">
                                <Upload className="w-6 h-6 text-emp-text-secondary group-hover:text-emp-dark" />
                            </div>
                            <p className="text-sm font-medium text-emp-text-primary group-hover:text-emp-dark">Click to upload or drag and drop</p>
                            <p className="text-xs text-emp-text-secondary mt-1">PDF, JPG, PNG (Max 5MB)</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="w-full h-[54px] bg-emp-dark text-white rounded-lg font-bold hover:bg-emp-primary transition flex items-center justify-center space-x-2 disabled:opacity-70 shadow-md hover:shadow-lg transform active:scale-[0.99]"
                        >
                            {status === 'submitting' ? (
                                <span>Sending...</span>
                            ) : (
                                <>
                                    <Send size={18} />
                                    <span>Submit Feedback</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeedbackForm;
