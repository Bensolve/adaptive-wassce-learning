// components/StatsBar.tsx – Handles stats bar
import { Profile } from "../types/types"; // assume you create a types file if needed

type Props = {
    profile: Profile | null;
};

export default function StatsBar({ profile }: Props) {
    return (
        <div className="bg-blue-900/40 border-2 border-blue-500 rounded-2xl p-5 mb-8">
            <div className="grid grid-cols-3 text-center text-sm">
                <div><span className="text-blue-300">Level</span><br /><span className="text-2xl font-bold text-white">{profile?.level || 1}</span></div>
                <div><span className="text-blue-300">XP</span><br /><span className="text-2xl font-bold text-yellow-400">{profile?.xp || 0} / {profile?.level * 100 || 100}</span></div>
                <div><span className="text-blue-300">Streak</span><br /><span className="text-2xl font-bold text-orange-400">{profile?.streak || 0} days</span></div>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2 mt-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: `${((profile?.xp || 0) % 100) / 100 * 100}%` }}></div>
            </div>
        </div>
    );
}