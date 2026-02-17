import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // 'en' or 'ta'

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
    };

    const translations = {
        en: {
            home: "Home",
            about: "About Us",
            products: "Products",
            contact: "Contact",
            login: "Customer Login",
            heroTitle: "Secure Your Future with LIK",
            heroSubtitle: "Life Insurance Kompany - Trusted by Millions",
            incomeLabel: "Monthly Income",
            recommendation: "Recommended Package",
            claimSpeed: "Average Claim Settlement Time",
            hours: "Hours",
            heroEmp: "Hero Employees",
            commandEmp: "Command of the EMP",
            departmentManager: "Department Manager",
            employeeManager: "Employee Manager",
            submit: "Submit",
            name: "Name",
            fatherName: "Father's Name",
            motherName: "Mother's Name",
            bloodGroup: "Blood Group",
            mobile: "Mobile Number",
        },
        ta: {
            home: "முகப்பு",
            about: "எங்களை பற்றி",
            products: "தயாரிப்புகள்",
            contact: "தொடர்பு",
            login: "வாடிக்கையாளர் உள்நுழைவு",
            heroTitle: "LIK உடன் உங்கள் எதிர்காலத்தைப் பாதுகாக்கவும்",
            heroSubtitle: "லைஃப் இன்சூரன்ஸ் கம்பெனி - லட்சக்கணக்கானோரால் நம்பப்படுகிறது",
            incomeLabel: "மாத வருமானம்",
            recommendation: "பரிந்துரைக்கப்பட்ட தொகுப்பு",
            claimSpeed: "சராசரி உரிமைகோரல் தீர்வு நேரம்",
            hours: "மணிநேரம்",
            heroEmp: "ஹீரோ ஊழியர்கள்",
            commandEmp: "ஊழியர்களின் கட்டளை",
            departmentManager: "துறை மேலாளர்",
            employeeManager: "ஊழியர் மேலாளர்",
            submit: "சமர்ப்பிக்கவும்",
            name: "பெயர்",
            fatherName: "தந்தையின் பெயர்",
            motherName: "தாயின் பெயர்",
            bloodGroup: "இரத்த வகை",
            mobile: "கைபேசி எண்",
        }
    };

    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
