// types/types.ts – Types for User and Profile
export type User = {
  id: string;
  user_metadata: { display_name?: string };
};

export type Profile = {
  xp: number;
  level: number;
  streak: number;
  display_name: string;
};
