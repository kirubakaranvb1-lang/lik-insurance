import React from 'react';
import { Shield } from 'lucide-react';

const EmpHero = () => {
    return (
        <section className="bg-emp-primary text-white py-[80px] md:py-[100px] text-center relative overflow-hidden">
            {/* Optional background pattern or gradient could go here if needed, keeping it clean for now as per "Calm" requirement */}
            <div className="max-w-4xl mx-auto px-4 relative z-10 flex flex-col items-center">

                {/* Rounded gold badge icon */}
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-8 border border-emp-gold/50 backdrop-blur-sm shadow-[0_0_20px_rgba(212,175,55,0.2)] animate-fade-in">
                    <Shield className="w-8 h-8 text-emp-gold" fill="currentColor" />
                </div>

                <h1 className="font-playfair font-bold text-[40px] md:text-[56px] leading-[1.2] tracking-[-0.5px] mb-6 animate-slide-up">
                    Command of the <span className="text-emp-gold inline-block transform hover:scale-105 transition-transform duration-300 cursor-default">EMP</span>
                </h1>

                <p className="font-sans font-normal text-[18px] md:text-[20px] leading-[1.6] text-white/90 max-w-2xl animate-slide-up delay-100">
                    Share your experience, ask questions about insurance, raise complaints, or connect directly with our employees. Your feedback helps us improve!
                </p>
            </div>
        </section>
    );
};

export default EmpHero;
