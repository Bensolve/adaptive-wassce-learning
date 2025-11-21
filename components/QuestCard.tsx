// components/QuestCard.tsx – Handles quest card
import { useState } from "react";
import { Profile, User } from "../types/types";
import { supabase } from "@/lib/supabase";

type Props = {
    profile: Profile | null;
    user: User | null;
    setProfile: (profile: Profile) => void;
};

export default function QuestCard({ profile, user, setProfile }: Props) {
    const [selected, setSelected] = useState<number | null>(null);
    const [result, setResult] = useState<"correct" | "wrong" | null>(null);

    const handleSubmit = async () => {
        if (selected === 0) {
            setResult("correct");
            const newXp = (profile?.xp ?? 0) + 25;
            const newLevel = Math.floor(newXp / 100) + 1;

            await supabase.from("profiles").upsert({
                id: user!.id,
                xp: newXp,
                level: newLevel,
                display_name: profile?.display_name || user!.user_metadata.display_name,
            });

            setProfile({ ...profile!, xp: newXp, level: newLevel });
        } else {
            setResult("wrong");
        }
    };

    return (
        <div className="relative bg-gray-900/95 border-4 border-gray-700 rounded-3xl p-10 overflow-hidden">
            {result === "wrong" && <div className="absolute inset-0 border-8 border-red-600 rounded-3xl animate-ping pointer-events-none" />}

            <h2 className="text-3xl font-black text-cyan-400 text-center mb-6 tracking-widest">[DAILY QUEST]</h2>
            <p className="text-center text-xl text-gray-200 mb-10">
                A = {"{2, 4, 6, 8}"}  B = {"{1, 2, 3, 4, 5}"}<br />
                <span className="text-yellow-400 font-bold text-2xl">What be A ∩ B?</span>
            </p>

            <div className="space-y-5">
                {["{2, 4}", "{1, 5}", "{2, 4, 6, 8}", "{}"].map((opt, i) => {
                    const isCorrect = i === 0;
                    const isSelected = selected === i;

                    return (
                        <button
                            key={i}
                            onClick={() => setSelected(i)}
                            disabled={!!result}
                            className={`
                w-full p-6 text-left text-xl font-bold rounded-2xl transition-all duration-300
                ${result === null
                                    ? isSelected
                                        ? "bg-cyan-900/80 border-4 border-cyan-400 shadow-2xl shadow-cyan-500/60 glow-blue"
                                        : "bg-gray-800/70 border-2 border-gray-600 hover:border-cyan-500 hover:bg-gray-700"
                                    : isCorrect && result === "correct"
                                        ? "bg-green-900/90 border-4 border-green-400 shadow-2xl shadow-green-500/80 glow-green animate-pulse"
                                        : !isCorrect && isSelected && result === "wrong"
                                            ? "bg-red-900/90 border-4 border-red-500 shadow-2xl shadow-red-600/80 animate-pulse"
                                            : "bg-gray-800/50 border-2 border-gray-700 opacity-50"
                                }
              `}
                        >
                            <span className="text-cyan-300">{String.fromCharCode(65 + i)}) </span>
                            {opt}
                            {result === "correct" && isCorrect && "  ← CLEAR"}
                            {result === "wrong" && isSelected && "  ← FAILED"}
                        </button>
                    );
                })}
            </div>

            <button
                onClick={handleSubmit}
                disabled={selected === null || result !== null}
                className={`
          w-full mt-10 py-6 rounded-2xl font-black text-3xl tracking-wider transition-all
          ${result === "correct" ? "bg-green-600 cursor-default" : result === "wrong" ? "bg-red-700 cursor-default" : "bg-linear-to-r from-purple-700 to-blue-700 hover:scale-105 active:scale-95"}
        `}
            >
                {result === "correct" ? "GATE CLEARED!" : result === "wrong" ? "GATE FAILED" : "SUBMIT & CLAIM XP"}
            </button>

            {result && (
                <div className={`mt-8 p-8 rounded-2xl text-center font-black text-5xl tracking-widest animate-bounce ${result === "correct" ? "bg-linear-to-r from-green-600 to-emerald-600 text-green-100 glow-green" : "bg-linear-to-r from-red-700 to-red-900 text-red-100"}`}>
                    {result === "correct" ? "CLEAR!! +25 XP" : "FAILED..."}
                </div>
            )}
        </div>
    );
}