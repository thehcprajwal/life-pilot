// Optimized User Lambda Handler
import { createOptimizedHandler, CrudController } from './optimized-handler';
import { SupabaseRepository } from './supabase-client';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
  updated_at?: string;
}

class UserRepository extends SupabaseRepository<User> {
  constructor() {
    super('users');
  }

  // Add user-specific methods here if needed
  async findByEmail(email: string): Promise<User | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('email', email)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    return data;
  }
}

class UserController implements CrudController {
  private repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  async get(id: number): Promise<User | null> {
    return this.repository.findById(id);
  }

  async list(filters?: any): Promise<User[]> {
    return this.repository.findAll(filters);
  }

  async create(userData: Partial<User>): Promise<User> {
    // Add validation here
    if (!userData.email || !userData.name) {
      throw new Error('Name and email are required');
    }

    // Check if user already exists
    const existingUser = await this.repository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    return this.repository.create({
      ...userData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  }

  async update(id: number, userData: Partial<User>): Promise<User | null> {
    return this.repository.update(id, {
      ...userData,
      updated_at: new Date().toISOString()
    });
  }

  async delete(id: number): Promise<{ affected: number }> {
    return this.repository.delete(id);
  }
}

// Export the optimized handler
export const handler = createOptimizedHandler(new UserController(), 'User');