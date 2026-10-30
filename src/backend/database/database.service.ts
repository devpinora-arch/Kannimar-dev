import { Pool } from 'pg';
import type { QueryResult, PoolClient } from 'pg';
import { getDatabaseConfig, maskConnectionString } from './database.config';
import type { DatabaseHealth } from './database.types';

export class DatabaseService {
  private static instance: DatabaseService | null = null;
  private pool: Pool | null = null;
  private isConnecting = false;

  constructor() {
    this.initPool();
  }

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  /**
   * Initializes the persistent pg.Pool connection pool.
   * Single pool reused across all requests.
   */
  private initPool(): void {
    if (this.pool) return;

    try {
      const config = getDatabaseConfig();
      console.log(
        `[DatabaseService] Initializing Neon PostgreSQL pool: ${maskConnectionString(config.connectionString)}`
      );

      this.pool = new Pool({
        connectionString: config.connectionString,
        max: config.max,
        idleTimeoutMillis: config.idleTimeoutMillis,
        connectionTimeoutMillis: config.connectionTimeoutMillis,
        statement_timeout: config.statementTimeoutMillis,
        ssl: config.ssl,
      });

      this.pool.on('error', (err) => {
        console.error('[DatabaseService] Unexpected idle pool client error:', err.message);
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`[DatabaseService] Pool initialization deferred: ${message}`);
    }
  }

  /**
   * Checks if pool is active and initializes if missing.
   */
  private ensurePool(): Pool {
    if (!this.pool) {
      this.initPool();
    }
    if (!this.pool) {
      throw new Error(
        'Database pool is not initialized. Please ensure DATABASE_URL is configured in your environment.'
      );
    }
    return this.pool;
  }

  /**
   * Execute a parameterized SQL query.
   * Parameterized queries guarantee SQL injection immunity.
   */
  public async query<T = unknown>(
    sql: string,
    params: unknown[] = []
  ): Promise<QueryResult<T>> {
    const pool = this.ensurePool();
    const startTime = Date.now();

    try {
      const result = await pool.query<T>(sql, params);
      return result;
    } catch (err) {
      const duration = Date.now() - startTime;
      const message = err instanceof Error ? err.message : String(err);
      console.error(
        `[DatabaseService] Query failure after ${duration}ms: ${message} (SQL: ${sql.slice(0, 60)}...)`
      );
      throw err;
    }
  }

  /**
   * Execute a series of operations in a managed database transaction.
   * Handles BEGIN, COMMIT, ROLLBACK, and guarantees client release in finally block.
   */
  public async transaction<T>(
    callback: (client: PoolClient) => Promise<T>
  ): Promise<T> {
    const pool = this.ensurePool();
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      try {
        await client.query('ROLLBACK');
      } catch (rollbackErr) {
        console.error('[DatabaseService] Rollback error:', rollbackErr);
      }
      throw err;
    } finally {
      client.release();
    }
  }

  /**
   * Performs an active health check using a safe `SELECT 1` query.
   */
  public async healthCheck(): Promise<DatabaseHealth> {
    const timestamp = new Date().toISOString();
    const startTime = Date.now();

    try {
      const pool = this.ensurePool();
      await pool.query('SELECT 1 AS health_check');
      const latencyMs = Date.now() - startTime;

      return {
        status: 'healthy',
        database: 'neon-postgresql',
        latencyMs,
        timestamp,
      };
    } catch (err) {
      const latencyMs = Date.now() - startTime;
      const message = err instanceof Error ? err.message : String(err);

      return {
        status: 'unhealthy',
        database: 'neon-postgresql',
        latencyMs,
        timestamp,
        error: message,
      };
    }
  }

  /**
   * NestJS lifecycle hook: onModuleDestroy / application shutdown.
   * Drains and terminates all pooled connections gracefully.
   */
  public async close(): Promise<void> {
    if (this.pool) {
      console.log('[DatabaseService] Draining Neon PostgreSQL pool connections...');
      await this.pool.end();
      this.pool = null;
      DatabaseService.instance = null;
    }
  }

  /**
   * NestJS onModuleDestroy alias
   */
  public async onModuleDestroy(): Promise<void> {
    await this.close();
  }
}

