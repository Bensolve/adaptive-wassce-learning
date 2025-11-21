// components/StatsBar.tsx – Handles stats bar
import { Profile } from "../types/types"; // assume you create a types file if needed

type Props = {
    profile: Profile | null;
};

export default function StatsBar({ profile }: Props) {
    // Provide safe defaults so fields can't be undefined at render-time
    const level = profile?.level ?? 1;
    const xp = profile?.xp ?? 0;
    const streak = profile?.streak ?? 0;

    // XP required for next level (assumes 100 * level)
    const xpForNext = Math.max(1, level * 100);

    // Progress toward next level as a percentage, clamped 0..100
    const progress = Math.min(100, Math.max(0, Math.round(((xp % xpForNext) / xpForNext) * 100)));

    return (
        <div className="bg-blue-900/40 border-2 border-blue-500 rounded-2xl p-5 mb-8">
            <div className="grid grid-cols-3 text-center text-sm">
                <div>
                    <span className="text-blue-300">Level</span><br />
                    <span className="text-2xl font-bold text-white">{level}</span>
                </div>
                <div>
                    <span className="text-blue-300">XP</span><br />
                    <span className="text-2xl font-bold text-yellow-400">{xp} / {xpForNext}</span>
                </div>
                <div>
                    <span className="text-blue-300">Streak</span><br />
                    <span className="text-2xl font-bold text-orange-400">{streak} days</span>
                </div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2 mt-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${progress}%` }} />
            </div>
        </div>
    );
}