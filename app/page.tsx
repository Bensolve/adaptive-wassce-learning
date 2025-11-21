// app/page.tsx – Main page, handles logic and renders components
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import LoginScreen from "@/components/LoginScreen";
import StatsBar from "@/components/StatsBar";
import QuestCard from "@/components/QuestCard";

type User = {
  id: string;
  user_metadata: { display_name?: string };
};

type Profile = {
  xp: number;
  level: number;
  streak: number;
  display_name: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      if (data.user) fetchProfile(data.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("xp, level, streak, display_name")
      .eq("id", userId)
      .single();

    setProfile(
      data ?? {
        xp: 0,
        level: 1,
        streak: 0,
        display_name: user?.user_metadata?.display_name || "Hunter",
      }
    );
  };

  if (!user) return <LoginScreen />;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-linear-to-br from-gray-900 via-black to-gray-900 opacity-95"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_60%)]"></div>

      <div className="relative bg-gray-900/90 backdrop-blur-md border-4 border-blue-500 rounded-2xl p-8 max-w-2xl w-full shadow-2xl shadow-blue-500/50">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-blue-400 tracking-wide">SYSTEM</h1>
          <p className="text-2xl mt-4 text-green-400">Welcome, {profile?.display_name}!</p>
        </div>

        <StatsBar profile={profile} />
        <QuestCard profile={profile} user={user} setProfile={setProfile} />
      </div>
    </div>
  );
}