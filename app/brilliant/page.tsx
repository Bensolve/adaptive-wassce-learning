"use client";
import React, { useState } from "react";
import Step from "../../components/Step";
import { setsLesson } from "../../data/setsLesson";

export default function BrilliantSetsLesson() {
    const [currentStep, setCurrentStep] = useState(0);

    const handleNext = () => setCurrentStep((prev) => prev + 1);

    if (currentStep >= setsLesson.length)
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-green-50">
                <h1 className="text-3xl font-bold mb-4">🎉 Lesson Complete!</h1>
                <p>You’ve learned the basics of Sets. Great job!</p>
            </div>
        );

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center">
            <Step {...setsLesson[currentStep]} onNext={handleNext} />
            <p className="text-center mt-2 text-gray-600">
                Step {currentStep + 1} of {setsLesson.length}
            </p>
        </div>
    );
}
