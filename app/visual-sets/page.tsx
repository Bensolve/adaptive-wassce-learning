// app/sets/page.tsx → THIS ACTUALLY TEACHES (Brilliant.org style)
"use client";

import { useState } from "react";

export default function RealSetsLesson() {
    const [step, setStep] = useState(1);
    const [overlap, setOverlap] = useState<string[]>([]);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">

            {/* STEP 1: Real-life example */}
            {step === 1 && (
                <div className="text-center max-w-2xl">
                    <h1 className="text-6xl font-bold text-cyan-400 mb-12">Real Life Sets</h1>
                    <div className="space-y-12 text-3xl">
                        <p>Kotoko fans = {"Amoako, Danso, Baah, Kofi"}</p>
                        <p>Hearts fans = {"Baah, Kofi, Yaw, Ebo"}</p>
                    </div>
                    <button
                        onClick={() => setStep(2)}
                        className="mt-20 px-24 py-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-5xl font-black">
                        Who supports BOTH teams?
                    </button>
                </div>
            )}

            {/* STEP 2: Let them discover */}
            {step === 2 && (
                <div className="text-center">
                    <h2 className="text-5xl font-bold text-yellow-400 mb-12">Drag the fans who support BOTH</h2>

                    <div className="grid grid-cols-4 gap-8 mb-16">
                        {["Amoako", "Danso", "Baah", "Kofi", "Yaw", "Ebo"].map(name => (
                            <div key={name} draggable onDragStart={(e) => e.dataTransfer.setData("text", name)}
                                className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold cursor-grab">
                                {name.slice(0, 3)}
                            </div>
                        ))}
                    </div>

                    <div onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                            e.preventDefault();
                            const name = e.dataTransfer.getData("text");
                            if (!overlap.includes(name)) setOverlap([...overlap, name]);
                        }}
                        className="w-80 h-80 mx-auto bg-purple-900/60 rounded-full border-8 border-purple-500 flex flex-col items-center justify-center text-4xl font-bold">
                        {overlap.length === 0 && "Drop here"}
                        <div className="mt-4 flex gap-4">
                            {overlap.map(n => (
                                <div key={n} className="px-6 py-3 bg-yellow-500 text-black rounded-full">{n.slice(0, 3)}</div>
                            ))}
                        </div>
                    </div>

                    <button onClick={() => overlap.sort().join("") === "BaahKofi" && setStep(3)}
                        className="mt-16 px-24 py-12 bg-green-600 rounded-full text-5xl font-black">
                        CHECK
                    </button>
                </div>
            )}

            {/* STEP 3: Teach the name + reward */}
            {step === 3 && (
                <div className="text-center animate-bounce">
                    <h1 className="text-9xl font-black text-green-400 mb-8">CLEAR!</h1>
                    <p className="text-5xl text-yellow-400 mb-8">+50 XP</p>
                    <div className="text-4xl space-y-6">
                        <p>Baah and Kofi support <span className="text-cyan-400">BOTH</span> teams</p>
                        <p className="text-6xl">That’s called the <span className="text-purple-400 font-black">INTERSECTION</span></p>
                        <p className="text-7xl text-cyan-400">A ∩ B</p>
                    </div>
                </div>
            )}
        </div>
    );
}