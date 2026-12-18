import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './types';

/**
 * The Supabase client, imported on first use. A static import of ./client puts supabase-js in the
 * first script every page downloads, though most pages never reach the database before the visitor
 * submits an enquiry. Public-page code uses this; admin code keeps importing ./client directly.
 */
export const getSupabase = (): Promise<SupabaseClient<Database>> => import('./client').then((m) => m.supabase);
