import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Initialize user from localStorage if available
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('lik_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // Initialize all users history
    const [allUsers, setAllUsers] = useState(() => {
        const savedAllUsers = localStorage.getItem('_lik_all_users');
        return savedAllUsers ? JSON.parse(savedAllUsers) : [];
    });

    const login = (userData) => {
        // In a real app, this would validate against a backend
        // For this demo, we trust the input and store it
        const newUser = {
            ...userData,
            isLoggedIn: true,
            loginTime: new Date().toISOString(),
            lastLogin: new Date().toISOString()
        };

        setUser(newUser);
        localStorage.setItem('lik_user', JSON.stringify(newUser));

        // Update all users history
        setAllUsers(prevUsers => {
            // Check if user already exists based on mobile number
            const existingUserIndex = prevUsers.findIndex(u => u.mobile === newUser.mobile);
            let newUsersList;

            if (existingUserIndex >= 0) {
                // Update existing user
                newUsersList = [...prevUsers];
                newUsersList[existingUserIndex] = { ...newUsersList[existingUserIndex], ...newUser };
            } else {
                // Add new user
                newUsersList = [...prevUsers, newUser];
            }

            localStorage.setItem('_lik_all_users', JSON.stringify(newUsersList));
            return newUsersList;
        });

        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('lik_user');
    };

    const updateProfile = (updatedData) => {
        if (!user) return false;
        const newUser = { ...user, ...updatedData };
        setUser(newUser);
        localStorage.setItem('lik_user', JSON.stringify(newUser));

        // Also update in allUsers list
        setAllUsers(prevUsers => {
            const newUsersList = prevUsers.map(u =>
                u.mobile === user.mobile ? { ...u, ...updatedData } : u
            );
            localStorage.setItem('_lik_all_users', JSON.stringify(newUsersList));
            return newUsersList;
        });

        return true;
    };

    // Admin Authentication
    const [adminUser, setAdminUser] = useState(() => {
        const savedAdmin = localStorage.getItem('lik_admin_user');
        return savedAdmin ? JSON.parse(savedAdmin) : null;
    });

    const loginAdmin = (username, password) => {
        // Hardcoded admin credentials for demo
        const validAdmins = ['kiruba', 'kishor'];
        const validPassword = 'LIK2026';

        if (validAdmins.includes(username.toLowerCase()) && password === validPassword) {
            const newAdmin = {
                username: username,
                role: 'super_admin',
                loginTime: new Date().toISOString()
            };
            setAdminUser(newAdmin);
            localStorage.setItem('lik_admin_user', JSON.stringify(newAdmin));
            return true;
        }
        return false;
    };

    const logoutAdmin = () => {
        setAdminUser(null);
        localStorage.removeItem('lik_admin_user');
    };

    return (
        <AuthContext.Provider value={{
            user,
            allUsers,
            login,
            logout,
            updateProfile,
            adminUser,
            loginAdmin,
            logoutAdmin
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
