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
exports.RecoveryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let RecoveryService = class RecoveryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPlans() {
        return this.prisma.recoveryPlan.findMany({
            include: { tasks: true },
        });
    }
    async getPlan(id) {
        const plan = await this.prisma.recoveryPlan.findUnique({
            where: { id },
            include: { tasks: true },
        });
        if (!plan)
            throw new common_1.NotFoundException('Plan not found');
        return plan;
    }
    async updateProgress(userId, dto) {
        return this.prisma.userRecoveryProgress.upsert({
            where: {
                userId_taskId: {
                    userId,
                    taskId: dto.taskId,
                },
            },
            update: {
                completed: dto.completed,
                completedAt: dto.completed ? new Date() : null,
            },
            create: {
                userId,
                taskId: dto.taskId,
                completed: dto.completed,
                completedAt: dto.completed ? new Date() : null,
            },
        });
    }
    async getUserProgress(userId) {
        return this.prisma.userRecoveryProgress.findMany({
            where: { userId },
            include: { task: true },
        });
    }
};
exports.RecoveryService = RecoveryService;
exports.RecoveryService = RecoveryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RecoveryService);
//# sourceMappingURL=recovery.service.js.map