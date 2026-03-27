"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMoodTrend(userId) {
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
    async getPainTrend(userId) {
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
    async getStats(userId) {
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
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map