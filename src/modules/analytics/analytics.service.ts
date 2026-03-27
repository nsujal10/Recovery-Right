import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getMoodTrend(userId: string) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const checkins = await this.prisma.dailyCheckin.findMany({
      where: {
        userId,
        date: { gte: thirtyDaysAgo },
      },
      select: { date: true, mood: true },
      orderBy: { date: 'asc' },
    });

    return checkins;
  }

  async getPainTrend(userId: string) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const logs = await this.prisma.painLog.findMany({
      where: {
        userId,
        createdAt: { gte: thirtyDaysAgo },
      },
      select: { createdAt: true, intensity: true },
      orderBy: { createdAt: 'asc' },
    });

    return logs.map(log => ({
        date: log.createdAt.toISOString().split('T')[0],
        intensity: log.intensity
    }));
  }

  async getStats(userId: string) {
    const [checkinCount, goalCount, completedGoals] = await Promise.all([
      this.prisma.dailyCheckin.count({ where: { userId } }),
      this.prisma.goal.count({ where: { userId } }),
      this.prisma.goal.count({ where: { userId, completed: true } }),
    ]);

    return {
      totalCheckins: checkinCount,
      goalsProgress: goalCount > 0 ? (completedGoals / goalCount) * 100 : 0,
      completedGoals,
      totalGoals: goalCount
    };
  }
}
