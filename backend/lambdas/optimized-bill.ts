// Optimized Bill Lambda Handler
import { createOptimizedHandler, CrudController } from './optimized-handler';
import { SupabaseRepository } from './supabase-client';

interface Bill {
  id: number;
  user_id: number;
  title: string;
  amount: number;
  due_date: string;
  category: string;
  status: 'pending' | 'paid' | 'overdue';
  description?: string;
  created_at?: string;
  updated_at?: string;
}

class BillRepository extends SupabaseRepository<Bill> {
  constructor() {
    super('bills');
  }

  // Add bill-specific methods
  async findByUserId(userId: number): Promise<Bill[]> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId)
      .order('due_date', { ascending: true });

    if (error) {
      throw error;
    }

    return data || [];
  }

  async findOverdueBills(): Promise<Bill[]> {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await this.client
      .from(this.tableName)
      .select('*')
      .lt('due_date', today)
      .eq('status', 'pending');

    if (error) {
      throw error;
    }

    return data || [];
  }
}

class BillController implements CrudController {
  private repository: BillRepository;

  constructor() {
    this.repository = new BillRepository();
  }

  async get(id: number): Promise<Bill | null> {
    return this.repository.findById(id);
  }

  async list(filters?: any): Promise<Bill[]> {
    if (filters?.user_id) {
      return this.repository.findByUserId(Number(filters.user_id));
    }
    if (filters?.overdue === 'true') {
      return this.repository.findOverdueBills();
    }
    return this.repository.findAll(filters);
  }

  async create(billData: Partial<Bill>): Promise<Bill> {
    // Add validation
    if (!billData.title || !billData.amount || !billData.due_date || !billData.user_id) {
      throw new Error('Title, amount, due_date, and user_id are required');
    }

    if (billData.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    return this.repository.create({
      ...billData,
      status: billData.status || 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
  }

  async update(id: number, billData: Partial<Bill>): Promise<Bill | null> {
    if (billData.amount && billData.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    return this.repository.update(id, {
      ...billData,
      updated_at: new Date().toISOString()
    });
  }

  async delete(id: number): Promise<{ affected: number }> {
    return this.repository.delete(id);
  }
}

// Export the optimized handler
export const handler = createOptimizedHandler(new BillController(), 'Bill');