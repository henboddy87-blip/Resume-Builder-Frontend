export interface User {
  id: number;
  email: string;
  username?: string;
  full_name?: string;
  avatar_url?: string;
  is_active: number;
  is_verified: number;
  provider: string;
  google_id?: string;
  github_id?: string;
  facebook_id?: string;
  apple_id?: string;
  role: string;
  status: string;
  last_login?: string;
  favorite_templates?: string[];
  created_at: string;
  updated_at?: string;
}
