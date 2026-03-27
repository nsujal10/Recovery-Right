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
exports.PainService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let PainService = class PainService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const { areas, symptoms, ...rest } = dto;
        return this.prisma.painLog.create({
            data: {
                ...rest,
                userId,
                areas: {
                    create: areas.map(name => ({ name })),
                },
                symptoms: {
                    create: symptoms.map(name => ({ name })),
                },
            },
            include: {
                areas: true,
                symptoms: true,
            },
        });
    }
    async getAll(userId) {
        return this.prisma.painLog.findMany({
            where: { userId },
            include: {
                areas: true,
                symptoms: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getOne(userId, id) {
        const log = await this.prisma.painLog.findUnique({
            where: { id },
            include: {
                areas: true,
                symptoms: true,
            },
        });
        if (!log || log.userId !== userId) {
            throw new common_1.NotFoundException('Pain log not found');
        }
        return log;
    }
};
exports.PainService = PainService;
exports.PainService = PainService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PainService);
//# sourceMappingURL=pain.service.js.map