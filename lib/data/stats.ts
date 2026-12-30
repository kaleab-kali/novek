import type { Metric } from "@/lib/types";
import { companyStats as siteCompanyStats } from "@/lib/data/site";

export const companyStats: Metric[] = [...siteCompanyStats];

export const impactMetrics: Metric[] = [];

export const industryStats: Metric[] = [];

export const growthMetrics: Metric[] = [];
