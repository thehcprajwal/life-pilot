// Optimized Supabase Client for Lambda
// Connection pooling and caching for better performance

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Global connection instance (reused across lambda invocations)
let supabaseClient: SupabaseClient | null = null;

// Environment variables
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

export function getSupabaseClient(): SupabaseClient {
  // Reuse existing connection if available
  if (supabaseClient) {
    return supabaseClient;
  }

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('Missing Supabase environment variables');
  }

  // Create new client with optimized settings
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false, // Don't persist sessions in Lambda
      autoRefreshToken: false, // Don't auto-refresh in Lambda
    },
    db: {
      schema: 'public',
    },
    global: {
      headers: {
        'x-client-info': 'life-pilot-lambda',
      },
    },
  });

  return supabaseClient;
}

// Base repository class for common CRUD operations
export class SupabaseRepository<T> {
  protected client: SupabaseClient;
  protected tableName: string;

  constructor(tableName: string) {
    this.client = getSupabaseClient();
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = not found
      throw error;
    }

    return data;
  }

  async findAll(filters?: Record<string, any>): Promise<T[]> {
    let query = this.client.from(this.tableName).select('*');

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query = query.eq(key, value);
        }
      });
    }

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    return data || [];
  }

  async create(item: Partial<T>): Promise<T> {
    const { data, error } = await this.client
      .from(this.tableName)
      .insert(item)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async update(id: number, updates: Partial<T>): Promise<T | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    return data;
  }

  async delete(id: number): Promise<{ affected: number }> {
    const { error, count } = await this.client
      .from(this.tableName)
      .delete({ count: 'exact' })
      .eq('id', id);

    if (error) {
      throw error;
    }

    return { affected: count || 0 };
  }
}