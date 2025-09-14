import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DataSource, Repository } from "typeorm";
import { DailyRevenue } from "../entities/daily-revenue.entity";

@Injectable()
export class RevenueService {
  constructor(
    @InjectRepository(DailyRevenue)
    private repo: Repository<DailyRevenue>,
    private dataSource: DataSource,
  ) {}

  async getAll(): Promise<DailyRevenue[]> {
    return this.repo.find();
  }

  async refresh(): Promise<void> {
    await this.dataSource.query(
      `REFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue`,
    );
  }
}
