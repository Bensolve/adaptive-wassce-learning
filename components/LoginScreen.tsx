// components/LoginScreen.tsx – Handles login screen
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginScreen() {
    const [name, setName] = useState("");

    const awaken = async () => {
        if (!name.trim()) return alert("Enter your hunter name!");
        await supabase.auth.signInAnonymously({ options: { data: { display_name: name } } });
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
            <div className="fixed inset-0 bg-linear-to-br from-gray-900 via-black to-gray-900 opacity-95" />
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent_70%)]" />

            <div className="relative bg-gray-900/90 backdrop-blur-md border-4 border-blue-600 rounded-3xl p-16 max-w-md w-full text-center shadow-2xl shadow-blue-500/50">
                <h1 className="text-7xl font-black text-cyan-400 glow-blue mb-8 animate-pulse">SYSTEM</h1>
                <p className="text-3xl text-red-400 font-bold mb-12">Double Awakening Detected...</p>
                <input
                    type="text"
                    placeholder="Enter your hunter name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && awaken()}
                    className="w-full px-8 py-6 bg-gray-800 border-4 border-blue-600 rounded-2xl text-white text-2xl mb-10 placeholder-gray-500 focus:outline-none focus:border-cyan-400 glow-blue"
                />
                <button
                    onClick={awaken}
                    className="w-full py-8 bg-linear-to-r from-purple-700 to-blue-700 text-white font-black text-4xl rounded-2xl hover:scale-105 active:scale-95 transition glow-purple"
                >
                    AWAKEN
                </button>
            </div>
        </div>
    );
}