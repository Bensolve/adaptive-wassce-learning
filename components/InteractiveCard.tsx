"use client";
import { useState } from "react";

interface Props{
    question: string;
    answer : string;
}

export default function InteractiveCard(
    {question, answer} :Props)
{
    const[show, setshow] = useState(false);

    return (
        <div onClick={() => setshow(!show)} className="w-full max-w-sm mx-auto p-6 bg-white shadow-lg rounded-2xl
        cursor-pointer transition-transform active:scale-95">
            {!show ?(
                <div className="text-center">
                    <h2 className="text-xl font-bold text-blue-600">{question}</h2>
                    <p className="text-gray-500 mt-2">Tap to reveal</p>
                </div>

            ):(
                <div className="text-center">
                    <h2 className="text-xl font-bold text-green-600">Answer</h2>
                    <p className="text-gray-700">{answer}</p>
                </div>
            )}

        </div>
    );

}