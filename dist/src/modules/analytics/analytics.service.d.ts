import { PrismaService } from '../../prisma/prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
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
