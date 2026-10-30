import { DatabaseService } from './database.service';

/**
 * DatabaseModule
 * Encapsulates the direct PostgreSQL database connection pool and query service.
 * Compatible with NestJS dependency injection architecture.
 */
export class DatabaseModule {
  static getService(): DatabaseService {
    return DatabaseService.getInstance();
  }
}

export { DatabaseService };

