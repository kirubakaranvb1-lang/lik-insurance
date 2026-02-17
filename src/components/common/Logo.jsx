import React from 'react';

const Logo = ({ className = "h-10 w-10" }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={className}
        fill="none"
    >
        {/* Shield Base */}
        <path
            d="M50 95C50 95 90 75 90 35V15L50 5L10 15V35C10 75 50 95 50 95Z"
            fill="var(--color-lik-green)"
            stroke="var(--color-lik-gold)"
            strokeWidth="4"
        />
        {/* LIK Letters/Symbolism */}
        <path
            d="M35 35V65H65"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx="65" cy="35" r="5" fill="var(--color-lik-gold)" />

        {/* Golden Laurel/Abstract design */}
        <path
            d="M20 55C20 55 30 80 50 85C70 80 80 55 80 55"
            stroke="var(--color-lik-gold)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.5"
        />
    </svg>
);

export default Logo;
