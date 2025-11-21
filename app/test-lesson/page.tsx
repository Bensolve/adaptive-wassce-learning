// app/test-lesson/page.tsx – FIXED + NEXT BUTTON LIKE BRILLIANT.ORG
"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import Markdown from "react-markdown";

export default function TestLesson() {
    const [lesson, setLesson] = useState<any>(null);
    const [problem, setProblem] = useState<any>(null);
    const [options, setOptions] = useState<string[]>([]);
    const [selected, setSelected] = useState<number | null>(null);
    const [result, setResult] = useState<"correct" | "wrong" | null>(null);
    const [showNext, setShowNext] = useState(false);
    const quizRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        supabase
            .from("lessons")
            .select("*, problems(*)")
            .eq("slug", "introduction-to-sets")
            .single()
            .then(({ data }) => {
                setLesson(data);
                const prob = data.problems[0];
                setProblem(prob);
                try {
                    setOptions(JSON.parse(prob.options.replace(/'/g, '"')));
                } catch {
                    setOptions(["{2, 4}", "{1, 5}", "{2, 4, 6, 8}", "{}"]);
                }
            });
    }, []);

    const submit = () => {
        if (selected === null || !problem) return;
        const correct = parseInt(problem.correct_answer);
        setResult(selected === correct ? "correct" : "wrong");
        if (selected === correct) setShowNext(true);
    };

    const goToNext = () => {
        quizRef.current?.scrollIntoView({ behavior: "smooth" });
        setShowNext(false);
        setResult(null);
        setSelected(null);
    };

    if (!lesson || !problem) return <div className="text-white text-4xl text-center pt-40">Loading...</div>;

    return (
        <div className="min-h-screen bg-black text-white pb-32">
            <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 opacity-95" />
            <div className="relative max-w-4xl mx-auto p-8 pt-32">

                <h1 className="text-7xl font-black text-cyan-400 text-center mb-16 glow-blue tracking-widest">
                    SYSTEM
                </h1>

                {/* FULL LESSON — now works with your real # and ## headings */}
                <div className="bg-gray-900/90 border-4 border-blue-600 rounded-3xl p-12 mb-16 shadow-2xl">
                    <h2 className="text-5xl font-black text-yellow-400 text-center mb-12 glow-blue">
                        {lesson.title}
                    </h2>
                    <Markdown
                        components={{
                            h1: ({ children }) => <h1 className="text-4xl font-black text-cyan-400 mb-8 mt-12">{children}</h1>,
                            h2: ({ children }) => <h2 className="text-3xl font-bold text-cyan-400 mb-6 mt-10">{children}</h2>,
                            p: ({ children }) => <p className="text-xl leading-relaxed text-gray-200 mb-6">{children}</p>,
                            strong: ({ children }) => <strong className="text-white font-bold">{children}</strong>,
                            ul: ({ children }) => <ul className="list-disc ml-8 text-gray-200 space-y-3 mb-6">{children}</ul>,
                            li: ({ children }) => <li className="text-xl">{children}</li>,
                        }}
                    >
                        {lesson.content_markdown}
                    </Markdown>
                </div>

                {/* QUIZ SECTION — with "Next" button like Brilliant */}
                <div ref={quizRef} className="bg-gray-900/95 border-4 border-gray-700 rounded-3xl p-12">
                    <h2 className="text-5xl font-black text-cyan-400 text-center mb-10">[DAILY QUEST]</h2>
                    <div className="text-2xl text-center mb-12" dangerouslySetInnerHTML={{ __html: problem.question }} />

                    <div className="space-y-6 max-w-2xl mx-auto">
                        {options.map((opt, i) => (
                            <button
                                key={i}
                                onClick={() => !result && setSelected(i)}
                                disabled={!!result}
                                className={`w-full p-8 text-left text-2xl font-bold rounded-2xl transition-all
                  ${selected === i && !result ? "bg-cyan-900/80 border-4 border-cyan-400 glow-blue shadow-2xl"
                                        : result === "correct" && i === parseInt(problem.correct_answer) ? "bg-green-900/90 border-4 border-green-400 glow-green animate-pulse"
                                            : result === "wrong" && selected === i ? "bg-red-900/90 border-4 border-red-500 animate-pulse"
                                                : "bg-gray-800/70 border-2 border-gray-600 hover:border-cyan-500"}`}
                            >
                                {String.fromCharCode(65 + i)}) {opt}
                                {result === "correct" && i === parseInt(problem.correct_answer) && " CLEAR"}
                                {result === "wrong" && selected === i && " FAILED"}
                            </button>
                        ))}
                    </div>

                    {!result && (
                        <button
                            onClick={submit}
                            disabled={selected === null}
                            className="w-full max-w-2xl mx-auto mt-12 py-8 rounded-2xl font-black text-4xl bg-gradient-to-r from-purple-700 to-blue-700 hover:scale-105 transition"
                        >
                            SUBMIT & CLAIM XP
                        </button>
                    )}

                    {result === "correct" && (
                        <div className="text-center mt-12">
                            <div className="inline-block px-20 py-10 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl text-6xl font-black glow-green animate-pulse">
                                CLEAR!! +25 XP
                            </div>
                        </div>
                    )}

                    {result === "wrong" && (
                        <div className="text-center mt-12 text-6xl font-black text-red-400">
                            FAILED... Try again
                        </div>
                    )}

                    {/* NEXT BUTTON — exactly like Brilliant */}
                    {showNext && (
                        <button
                            onClick={goToNext}
                            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-16 py-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black text-4xl rounded-full shadow-2xl hover:scale-110 transition animate-bounce"
                        >
                            NEXT
                        </button>
                    )}
                </div>

                <a href="/" className="fixed top-10 left-10 text-cyan-400 text-2xl underline">
                    ← Back to home
                </a>
            </div>
        </div>
    );
}