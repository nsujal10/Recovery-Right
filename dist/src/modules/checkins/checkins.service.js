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
exports.CheckinsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CheckinsService = class CheckinsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existing = await this.prisma.dailyCheckin.findUnique({
            where: {
                userId_date: {
                    userId,
                    date: today,
                },
            },
        });
        if (existing) {
            throw new common_1.ConflictException('You have already checked in today');
        }
        return this.prisma.dailyCheckin.create({
            data: {
                ...dto,
                userId,
                date: today,
            },
        });
    }
    async getAll(userId) {
        return this.prisma.dailyCheckin.findMany({
            where: { userId },
            orderBy: { date: 'desc' },
        });
    }
    async getToday(userId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return this.prisma.dailyCheckin.findUnique({
            where: {
                userId_date: {
                    userId,
                    date: today,
                },
            },
        });
    }
    async getStreak(userId) {
        const checkins = await this.prisma.dailyCheckin.findMany({
            where: { userId },
            orderBy: { date: 'desc' },
            select: { date: true },
        });
        if (checkins.length === 0)
            return 0;
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let lastDate = new Date(checkins[0].date);
        const diff = (today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24);
        if (diff > 1)
            return 0;
        streak = 1;
        for (let i = 1; i < checkins.length; i++) {
            const currentDate = new Date(checkins[i].date);
            const prevDate = new Date(checkins[i - 1].date);
            const dayDiff = (prevDate.getTime() - currentDate.getTime()) / (1000 * 3600 * 24);
            if (dayDiff === 1) {
                streak++;
            }
            else {
                break;
            }
        }
        return streak;
    }
};
exports.CheckinsService = CheckinsService;
exports.CheckinsService = CheckinsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CheckinsService);
//# sourceMappingURL=checkins.service.js.map