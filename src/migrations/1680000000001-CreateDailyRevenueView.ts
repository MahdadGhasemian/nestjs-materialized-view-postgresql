import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDailyRevenueView1680000000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create materialized view
    await queryRunner.query(`
      CREATE MATERIALIZED VIEW daily_revenue AS
      SELECT
        DATE(created_at) AS order_date,
        SUM(total_price) AS total_revenue
      FROM orders
      GROUP BY DATE(created_at)
    `);

    // Optional: add unique index for CONCURRENTLY refresh
    await queryRunner.query(`
      CREATE UNIQUE INDEX daily_revenue_order_date_idx ON daily_revenue(order_date)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP MATERIALIZED VIEW IF EXISTS daily_revenue`);
  }
}
