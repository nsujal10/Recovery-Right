import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getMoodTrend(userId: string): Promise<{
        date: Date;
        mood: number | null;
    }[]>;
    getPainTrend(userId: string): Promise<{
        date: string;
        intensity: number;
    }[]>;
    getStats(userId: string): Promise<{
        totalCheckins: number;
        goalsProgress: number;
        completedGoals: number;
        totalGoals: number;
    }>;
}
