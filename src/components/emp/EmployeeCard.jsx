import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const EmployeeCard = ({ employee }) => {
    return (
        <div className="bg-white rounded-[16px] p-6 border border-emp-border shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:transform hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 group h-full flex flex-col">
            <div className="flex items-start space-x-5">
                <div className="relative">
                    <div className="w-[60px] h-[60px] rounded-full bg-emp-dark flex items-center justify-center flex-shrink-0 text-emp-gold font-playfair font-bold text-xl border-2 border-white shadow-md">
                        {employee.initials}
                    </div>
                    {/* Status Indicator */}
                    <div className={`w-3.5 h-3.5 rounded-full ${employee.online ? 'bg-green-500' : 'bg-gray-300'} border-2 border-white absolute bottom-0 right-0 shadow-sm`} title={employee.online ? "Online" : "Offline"}></div>
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="font-sans font-bold text-[20px] text-emp-text-primary group-hover:text-emp-dark transition-colors truncate">{employee.name}</h3>
                    <p className="text-emp-primary font-semibold text-sm mb-1">{employee.department}</p>
                    <p className="text-emp-text-secondary text-sm leading-relaxed mb-1 line-clamp-2 min-h-[40px]">{employee.specialization}</p>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-emp-border/50">
                <button className="flex-1 flex items-center justify-center space-x-2 bg-emp-dark text-white px-4 py-2.5 rounded-[10px] text-sm font-bold hover:bg-emp-primary transition shadow hover:shadow-md active:transform active:scale-95">
                    <Phone size={16} />
                    <span>Call</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 bg-white text-emp-dark border border-emp-dark px-4 py-2.5 rounded-[10px] text-sm font-bold hover:bg-green-50 transition hover:shadow-sm active:transform active:scale-95">
                    <MessageCircle size={16} />
                    <span>WhatsApp</span>
                </button>
            </div>
        </div>
    );
};

export default EmployeeCard;
