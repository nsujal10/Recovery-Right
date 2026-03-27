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
exports.MentalService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let MentalService = class MentalService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const { symptoms, ...rest } = dto;
        return this.prisma.mentalLog.create({
            data: {
                ...rest,
                userId,
                symptoms: {
                    create: symptoms.map(name => ({ name })),
                },
            },
            include: {
                symptoms: true,
            },
        });
    }
    async getAll(userId) {
        return this.prisma.mentalLog.findMany({
            where: { userId },
            include: {
                symptoms: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getOne(userId, id) {
        const log = await this.prisma.mentalLog.findUnique({
            where: { id },
            include: {
                symptoms: true,
            },
        });
        if (!log || log.userId !== userId) {
            throw new common_1.NotFoundException('Mental log not found');
        }
        return log;
    }
};
exports.MentalService = MentalService;
exports.MentalService = MentalService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MentalService);
//# sourceMappingURL=mental.service.js.map