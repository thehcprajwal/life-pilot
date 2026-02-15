// Optimized Lambda Handler Base Class
// This reduces cold start times and memory usage

import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

// Connection pooling for database (initialize outside handler)
let dbConnection: any = null;

export interface CrudController {
  get(id: number): Promise<any>;
  create(data: any): Promise<any>;
  update(id: number, data: any): Promise<any>;
  delete(id: number): Promise<any>;
  list?(filters?: any): Promise<any[]>;
}

export class OptimizedHandler {
  private controller: CrudController;
  private resourceName: string;

  constructor(controller: CrudController, resourceName: string) {
    this.controller = controller;
    this.resourceName = resourceName;
  }

  // Main handler function
  async handle(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    // Initialize database connection if not exists (connection pooling)
    if (!dbConnection) {
      try {
        // Initialize your Supabase client here
        // dbConnection = createClient(supabaseUrl, supabaseKey);
      } catch (error) {
        console.error('Database connection failed:', error);
        return this.errorResponse(500, 'Database connection failed');
      }
    }

    const { httpMethod, pathParameters, body, queryStringParameters } = event;
    const id = pathParameters?.id ? Number(pathParameters.id) : null;
    
    let data: any = null;
    if (body) {
      try {
        data = JSON.parse(body);
      } catch (error) {
        return this.errorResponse(400, 'Invalid JSON in request body');
      }
    }

    try {
      switch (httpMethod) {
        case 'GET':
          if (id) {
            const item = await this.controller.get(id);
            if (!item) {
              return this.errorResponse(404, `${this.resourceName} not found`);
            }
            return this.successResponse(item);
          } else if (this.controller.list) {
            const items = await this.controller.list(queryStringParameters);
            return this.successResponse(items);
          } else {
            return this.errorResponse(400, 'ID required for GET request');
          }

        case 'POST':
          if (!data) {
            return this.errorResponse(400, 'Request body required');
          }
          const newItem = await this.controller.create(data);
          return this.successResponse(newItem, 201);

        case 'PUT':
          if (!id) {
            return this.errorResponse(400, 'ID required for PUT request');
          }
          if (!data) {
            return this.errorResponse(400, 'Request body required');
          }
          const updatedItem = await this.controller.update(id, data);
          if (!updatedItem) {
            return this.errorResponse(404, `${this.resourceName} not found`);
          }
          return this.successResponse(updatedItem);

        case 'DELETE':
          if (!id) {
            return this.errorResponse(400, 'ID required for DELETE request');
          }
          const deleteResult = await this.controller.delete(id);
          if (!deleteResult || (deleteResult.affected && deleteResult.affected === 0)) {
            return this.errorResponse(404, `${this.resourceName} not found`);
          }
          return this.successResponse(null, 204);

        default:
          return this.errorResponse(405, `Method ${httpMethod} not allowed`);
      }
    } catch (error) {
      console.error(`Error handling ${this.resourceName} request:`, error);
      return this.errorResponse(500, 'Internal server error');
    }
  }

  private successResponse(data: any, statusCode: number = 200): APIGatewayProxyResult {
    return {
      statusCode,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
      },
      body: data ? JSON.stringify(data) : ''
    };
  }

  private errorResponse(statusCode: number, message: string): APIGatewayProxyResult {
    return {
      statusCode,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
      },
      body: JSON.stringify({ 
        error: message,
        timestamp: new Date().toISOString()
      })
    };
  }
}

// Utility function to create optimized handlers
export function createOptimizedHandler(controller: CrudController, resourceName: string) {
  const handler = new OptimizedHandler(controller, resourceName);
  return async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    return handler.handle(event);
  };
}