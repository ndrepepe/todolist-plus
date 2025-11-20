import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find(u => u.username === username && u.password === password);

        if (foundUser) {
            // Don't store password in currentUser session
            const { password, ...userWithoutPass } = foundUser;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPass));
            setUser(userWithoutPass);
            return { success: true };
        }
        return { success: false, message: 'Invalid username or password' };
    };

    const register = (username, password, name) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.username === username)) {
            return { success: false, message: 'Username already exists' };
        }

        const newUser = { id: Date.now().toString(), username, password, name };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('currentUser');
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
