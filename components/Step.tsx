"use client";
import React, { useState } from "react";

type Option = { id: number; text: string; correct: boolean };
type StepProps = {
    question: string;
    options: Option[];
    multi?: boolean;
    onNext: () => void;
};

export default function Step({ question, options, multi = false, onNext }: StepProps) {
    const [selected, setSelected] = useState<number[]>([]);
    const [feedback, setFeedback] = useState<string>("");

    const handleClick = (opt: Option) => {
        if (multi) {
            setSelected((prev) =>
                prev.includes(opt.id) ? prev.filter((id) => id !== opt.id) : [...prev, opt.id]
            );
        } else {
            setSelected([opt.id]);
            setFeedback(opt.correct ? "✅ Correct!" : "❌ Try again.");
            if (opt.correct) setTimeout(onNext, 800);
        }
    };

    const checkMultiAnswer = () => {
        const allCorrect = options.every(
            (opt) => (opt.correct && selected.includes(opt.id)) || (!opt.correct && !selected.includes(opt.id))
        );
        setFeedback(allCorrect ? "✅ Correct!" : "❌ Try again.");
        if (allCorrect) setTimeout(onNext, 800);
    };

    return (
        <div className="p-6 bg-white rounded shadow w-full max-w-md mx-auto my-4">
            <h2 className="text-xl font-bold mb-4">{question}</h2>
            <div className="flex flex-col gap-3">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => handleClick(opt)}
                        className={`p-2 rounded border ${selected.includes(opt.id) ? "border-blue-500 bg-blue-100" : "border-gray-300"
                            }`}
                    >
                        {opt.text}
                    </button>
                ))}
            </div>
            {multi && (
                <button onClick={checkMultiAnswer} className="mt-3 bg-green-500 text-white p-2 rounded">
                    Submit Answer
                </button>
            )}
            {feedback && <p className="mt-4 font-semibold">{feedback}</p>}
        </div>
    );
}
