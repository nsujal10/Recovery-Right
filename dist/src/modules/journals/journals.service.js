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
exports.JournalsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let JournalsService = class JournalsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        return this.prisma.journal.create({
            data: {
                ...dto,
                userId,
            },
        });
    }
    async getAll(userId) {
        return this.prisma.journal.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async getOne(userId, id) {
        const journal = await this.prisma.journal.findUnique({ where: { id } });
        if (!journal || journal.userId !== userId)
            throw new common_1.NotFoundException('Journal not found');
        return journal;
    }
    async delete(userId, id) {
        const journal = await this.prisma.journal.findUnique({ where: { id } });
        if (!journal || journal.userId !== userId)
            throw new common_1.NotFoundException('Journal not found');
        return this.prisma.journal.delete({ where: { id } });
    }
};
exports.JournalsService = JournalsService;
exports.JournalsService = JournalsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], JournalsService);
//# sourceMappingURL=journals.service.js.map