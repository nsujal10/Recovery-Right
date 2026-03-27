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
exports.ResourcesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let ResourcesService = class ResourcesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAll() {
        return this.prisma.resource.findMany();
    }
    async getOne(id) {
        const resource = await this.prisma.resource.findUnique({ where: { id } });
        if (!resource)
            throw new common_1.NotFoundException('Resource not found');
        return resource;
    }
    async updateProgress(userId, dto) {
        return this.prisma.resourceProgress.upsert({
            where: {
                userId_resourceId: {
                    userId,
                    resourceId: dto.resourceId,
                },
            },
            update: {
                progressPercent: dto.progressPercent,
                completed: dto.completed ?? (dto.progressPercent === 100),
            },
            create: {
                userId,
                resourceId: dto.resourceId,
                progressPercent: dto.progressPercent,
                completed: dto.completed ?? (dto.progressPercent === 100),
            },
        });
    }
    async getUserProgress(userId) {
        return this.prisma.resourceProgress.findMany({
            where: { userId },
            include: { resource: true },
        });
    }
};
exports.ResourcesService = ResourcesService;
exports.ResourcesService = ResourcesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ResourcesService);
//# sourceMappingURL=resources.service.js.map