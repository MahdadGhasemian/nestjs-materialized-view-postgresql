# NestJS Materialized View with PostgreSQL

This is a NestJS application that demonstrates the use of PostgreSQL materialized views for efficient data aggregation and reporting. The application provides a practical example of how to implement and manage materialized views in a production-ready NestJS application.

## 🧠 Understanding Materialized Views in PostgreSQL

### What is a Materialized View?

A materialized view is a database object that contains the results of a query. Unlike regular views, materialized views store the query result as a physical table, which can be indexed and queried directly for better performance.

### Key Characteristics

- **Persisted Storage**: Results are stored on disk like a regular table
- **Manual Refresh**: Data doesn't update automatically; requires explicit refresh
- **Queryable**: Can be queried just like a regular table
- **Indexable**: Supports indexing for improved query performance

### Benefits in This Application

1. **Performance Optimization**
   - Pre-computes complex aggregations (daily revenue)
   - Reduces query execution time for repetitive analytics
   - Minimizes database load for frequently accessed data

2. **Simplified Application Logic**
   - Encapsulates complex SQL queries in the database layer
   - Cleaner, more maintainable code in the application layer
   - Consistent data access patterns

3. **Scalability**
   - Efficiently handles large datasets
   - Reduces computational overhead for analytical queries
   - Supports high-throughput applications

4. **Flexible Refresh Strategies**
   - On-demand refresh via API
   - Can be scheduled (e.g., using `@nestjs/schedule`)
   - Event-driven refresh based on business logic

---

## 🏗 Project Structure

```
src/
├── orders/
│   ├── dto/                    # Data Transfer Objects
│   │   ├── create-order.dto.ts
│   │   ├── get-order.dto.ts
│   │   └── get-revenue.dto.ts
│   ├── entities/                 # TypeORM entities
│   │   └── order.entity.ts
│   ├── migrations/               # Database migrations
│   │   └── 1680000000001-CreateDailyRevenueView.ts     # Order table definition
│   │   └── daily-revenue.entity.ts  # Materialized view definition
│   ├── orders.controller.ts    # Order endpoints
│   ├── orders.module.ts        # Order module definition
│   ├── orders.service.ts       # Order business logic
│   ├── daily-revenue.controller.ts  # Revenue endpoints
│   └── revenue.service.ts      # Materialized view logic
├── database/
│   └── migrations/            # Database migrations
└── main.ts                    # Application entry point
```

---

## 📊 Materialized View Migration

This project includes a TypeORM migration that creates a materialized view for efficient daily revenue reporting. The migration is located at `src/migrations/1680000000001-CreateDailyRevenueView.ts`.

### Migration Details

The migration creates a materialized view called `daily_revenue` that:
- Groups orders by date
- Calculates the total revenue for each day
- Creates an index on the `order_date` column for faster queries

```sql
CREATE MATERIALIZED VIEW daily_revenue AS
SELECT
  DATE(created_at) AS order_date,
  SUM(total_price) AS total_revenue
FROM orders
GROUP BY DATE(created_at);

-- Create index for efficient refresh and querying
CREATE UNIQUE INDEX daily_revenue_order_date_idx ON daily_revenue(order_date);
```

### Key Features of the Implementation

1. **Efficient Aggregation**
   - Pre-computes daily revenue totals
   - Reduces query execution time for repetitive analytics

2. **Optimized Performance**
   - Uses a unique index on `order_date` for faster lookups
   - Enables concurrent refreshes of the materialized view

3. **Maintenance**
   - The migration includes a `down` method for clean rollback
   - The view can be refreshed using the provided service methods

### How to Use

1. **Run Migrations**
   ```bash
   npm run typeorm migration:run
   ```

2. **Refresh the View**
   ```typescript
   // Manually refresh the materialized view
   await this.orderRepository.query('REFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue');
   ```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL (v12+)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/MahdadGhasemian/nestjs-materialized-view-postgresql.git
   cd nestjs-materialized-view-postgresql
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure environment
   ```bash
   cp .env.example .env
   # Update the .env file with your database credentials
   ```

4. Run database migrations
   ```bash
   npm run typeorm migration:run
   ```

5. Start the application
   ```bash
   # Development mode
   npm run start:dev
   ```

The application will be available at `http://localhost:3000`

---

## 🧪 Testing the Application

### Using Swagger UI

1. Access the interactive API documentation at:
   ```
   http://localhost:3000/docs
   ```

2. Test the following workflow:
   - **Create Orders**:
     - Use `POST /orders` to create new orders
     - Example request body: `{ "total_price": 99.99 }`
   - **View Orders**:
     - Use `GET /orders` to list all orders
   - **View Daily Revenue**:
     - Use `GET /daily-revenue` to see aggregated data
     - Initially, this might show outdated information
   - **Refresh Data**:
     - Use `POST /daily-revenue/refresh` to update the materialized view
     - Query `GET /daily-revenue` again to see updated results

### Using cURL

1. Create a new order:
   ```bash
   curl -X POST http://localhost:3000/orders \
     -H "Content-Type: application/json" \
     -d '{"total_price": 100}'
   ```

2. List all orders:
   ```bash
   curl http://localhost:3000/orders
   ```

3. Get daily revenue:
   ```bash
   curl http://localhost:3000/daily-revenue
   ```

4. Refresh materialized view:
   ```bash
   curl -X POST http://localhost:3000/daily-revenue/refresh
   ```

---

## 🔄 Refresh Strategies

The materialized view can be refreshed using different strategies:

1. **On-Demand Refresh**
   - Call `POST /daily-revenue/refresh` when needed
   - Gives you full control over when to update the data

2. **Scheduled Refresh**
   - Use `@nestjs/schedule` to refresh at regular intervals
   - Example: Refresh every hour
   ```typescript
   @Cron('0 * * * *') // Every hour
   async handleCron() {
     await this.revenueService.refresh();
   }
   ```

3. **Event-Driven Refresh**
   - Refresh after specific business events
   - Example: After creating a new order
   ```typescript
   async create(createOrderDto: CreateOrderDto) {
     const order = await this.ordersService.create(createOrderDto);
     await this.revenueService.refresh();
     return order;
   }
   ```

---

## 🏗 Database Schema

### Orders Table
```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Daily Revenue Materialized View
```sql
CREATE MATERIALIZED VIEW daily_revenue AS
SELECT 
  DATE(created_at) AS order_date,
  SUM(total_price) AS total_revenue
FROM 
  orders
GROUP BY 
  DATE(created_at)
ORDER BY 
  order_date DESC;

-- Create a unique index for concurrent refresh
CREATE UNIQUE INDEX idx_daily_revenue_date ON daily_revenue (order_date);
```

---

## 🛠 Production Considerations

1. **Performance Tuning**
   - Add appropriate indexes on frequently queried columns
   - Consider partitioning for very large datasets
   - Monitor and optimize refresh operations

2. **High Availability**
   - Implement database connection pooling
   - Consider read replicas for analytics queries
   - Set up proper monitoring and alerting

3. **Security**
   - Use environment variables for sensitive data
   - Implement proper authentication/authorization
   - Enable SSL for database connections

---

## 📚 Additional Resources

- [PostgreSQL Materialized Views Documentation](https://www.postgresql.org/docs/current/rules-materializedviews.html)
- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Caching Layer in Postgres](https://neon.com/guides/caching-with-materialized-views)
---
