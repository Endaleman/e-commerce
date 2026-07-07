import React, { createContext, useContext, useState } from "react";

const Authcontext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(
        localStorage.getItem("currentUserEmail")
            ? { email: localStorage.getItem("currentUserEmail") }
            : null
    );
    // SIGN UP
    function signUp(email, password) {
        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
            return {
                success: false,
                error: "Email already exists!",
            };
        }

        const newUser = {
            email,
            password,
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUserEmail", email);

        setUser({ email });

        return {
            success: true,
        };
    }
    // LOGIN
    function login(email, password) {
        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!existingUser) {
            return {
                success: false,
                error: "Invalid email or password",
            };
        }
        localStorage.setItem("currentUserEmail", email);
        setUser({ email });

        return {
            success: true,
        };
    }
    // LOGOUT
    function logout() {
        localStorage.removeItem("currentUserEmail");
        setUser(null);
    }
    return (
        <Authcontext.Provider
            value={{
                user,
                signUp,
                login,
                logout,
            }}
        >
            {children}
        </Authcontext.Provider>
    );
}
export function useAuth() {
    return useContext(Authcontext);
}
export default Authcontext;