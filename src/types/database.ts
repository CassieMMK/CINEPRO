export interface Video {
  id: string;
  created_at: string;
  title: string;
  description: string | null;
  url: string;
  thumbnail_url: string | null;
  user_id: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
}

export type DatabaseResult<T> = {
  data: T | null;
  error: Error | null;
  loading: boolean;
};
