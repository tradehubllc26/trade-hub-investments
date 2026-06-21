import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create client only if credentials are available
export const supabase: SupabaseClient = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'placeholder-key');

export type User = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  balance: number;
  created_at: string;
  kyc_status: 'pending' | 'verified' | 'rejected';
  account_status: 'active' | 'suspended' | 'closed';
};

export type Transaction = {
  id: string;
  user_id: string;
  type: 'deposit' | 'withdrawal' | 'investment' | 'profit' | 'referral';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  currency: string;
  created_at: string;
  description?: string;
};

export type Investment = {
  id: string;
  user_id: string;
  plan_name: string;
  amount: number;
  profit_rate: number;
  status: 'active' | 'completed' | 'cancelled';
  created_at: string;
  matures_at: string;
};

// Helper function to check if Supabase is configured
export const isSupabaseConfigured = (): boolean => {
  return Boolean(supabaseUrl && supabaseAnonKey);
};
