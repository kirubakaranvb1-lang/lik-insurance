import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LikBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            text: (
                <div>
                    <p className="font-bold mb-2">Welcome to LIK - Life Insurance Kompany! 🛡️</p>
                    <p className="mb-3">I can help you with Policy Ideas or you can reach our team directly:</p>

                    <div className="bg-lik-gold/10 p-2 rounded-lg border border-lik-gold/30 text-xs space-y-1">
                        <p><span className="font-bold">Department Manager:</span> Kishore</p>
                        <p><span className="font-bold">Employee Manager:</span> Kirubakaran R R</p>
                        <p className="font-bold mt-1">Contact Numbers:</p>
                        <p className="text-blue-600 font-medium">8870324290 & 8610450069</p>
                    </div>
                </div>
            ),
            isBot: true
        }
    ]);
    const [input, setInput] = useState("");

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { text: input, isBot: false };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput("");

        // Simulate Bot Response
        setTimeout(() => {
            let responseText = "I'm here to help! Ask me about 'policies', 'claims', or 'company info'.";
            const lowerInput = input.toLowerCase();

            if (lowerInput.includes("plan") || lowerInput.includes("policy") || lowerInput.includes("insurance") || lowerInput.includes("idea")) {
                responseText = (
                    <div>
                        <p className="mb-2 font-bold">Here are our popular Insurance Policies:</p>
                        <ul className="list-disc pl-4 space-y-1 text-xs mb-3">
                            <li><strong>Term Life:</strong> High coverage, low premium.</li>
                            <li><strong>Whole Life:</strong> Coverage till 100 years.</li>
                            <li><strong>Health Insurance:</strong> comprehensive medical cover.</li>
                            <li><strong>Child Plan:</strong> Secure your child's education.</li>
                            <li><strong>Pension Plan:</strong> Guaranteed income for retirement.</li>
                        </ul>
                        <div className="pt-3 border-t border-gray-100">
                            <p className="font-bold text-xs text-lik-green-dark mb-1">Need specific advice?</p>
                            <div className="text-[10px] text-gray-600 space-y-1">
                                <p><strong>Department Manager:</strong> Kishore</p>
                                <p><strong>Employee Manager:</strong> Kirubakaran R R</p>
                                <p><strong>Contact Numbers:</strong> <a href="tel:8870324290" className="text-blue-600">8870324290</a> & <a href="tel:8610450069" className="text-blue-600">8610450069</a></p>
                            </div>
                        </div>
                    </div>
                );
            } else if (lowerInput.includes("company") || lowerInput.includes("manager") || lowerInput.includes("contact") || lowerInput.includes("question")) {
                responseText = (
                    <div>
                        <p className="mb-2 font-bold text-lik-green-dark">Company Key Contacts:</p>
                        <div className="bg-lik-gold/10 p-2 rounded-lg border border-lik-gold/30 text-xs space-y-2">
                            <p><span className="font-bold">Department Manager:</span><br />Kishore</p>
                            <p><span className="font-bold">Employee Manager:</span><br />Kirubakaran R R</p>
                            <div className="pt-2 border-t border-lik-gold/20">
                                <p className="font-bold">Contact Numbers:</p>
                                <a href="tel:8870324290" className="block text-blue-600 hover:underline">88703 24290</a>
                                <a href="tel:8610450069" className="block text-blue-600 hover:underline">86104 50069</a>
                            </div>
                        </div>
                    </div>
                );
            } else if (lowerInput.includes("claim")) {
                responseText = (
                    <div>
                        <p className="mb-2">Our average claim settlement time is just 48 hours! We prioritize your peace of mind with a 97.8% settlement ratio.</p>
                        <div className="pt-2 border-t border-gray-100 mt-2">
                            <p className="font-bold text-xs text-lik-green-dark">For Claim Assistance:</p>
                            <p className="text-[10px] text-gray-600 mt-1">
                                Call: <a href="tel:8870324290" className="text-blue-600 font-bold">8870324290</a>
                            </p>
                        </div>
                    </div>
                );
            }

            setMessages(prev => [...prev, { text: responseText, isBot: true }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            <div className="pointer-events-auto">
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="mb-4 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[500px]"
                        >
                            {/* Header */}
                            <div className="bg-lik-green text-white p-4 flex justify-between items-center shadow-md">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-white/20 p-2 rounded-full">
                                        <Bot size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm">LIK Assistant</h3>
                                        <p className="text-[10px] text-lik-gold opacity-90">Online • Replies instantly</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-full transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 p-4 overflow-y-auto bg-[#f0f2f5] space-y-4 custom-scrollbar">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                                        <div
                                            className={`max-w-[85%] p-3.5 rounded-2xl text-sm shadow-sm leading-relaxed ${msg.isBot
                                                ? 'bg-white rounded-tl-none text-gray-800 border border-gray-100'
                                                : 'bg-lik-green text-white rounded-tr-none'
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Input Area */}
                            <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-lik-green/20 focus:border-lik-green text-sm text-gray-800 placeholder-gray-400 transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim()}
                                    className="bg-lik-green text-white p-2.5 rounded-full hover:bg-lik-green-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform active:scale-95"
                                >
                                    <Send size={18} />
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`bg-lik-green text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:bg-lik-green-dark transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center border-2 border-lik-gold ${isOpen ? 'rotate-90 scale-0 opacity-0 absolute' : 'scale-100 opacity-100'}`}
                >
                    <MessageCircle size={28} />
                    {/* Notification Dot */}
                    <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </div>
    );
};

export default LikBot;
