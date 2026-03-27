import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateResourceProgressDto } from './dto/resource.dto';

@Injectable()
export class ResourcesService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.resource.findMany();
  }

  async getOne(id: string) {
    const resource = await this.prisma.resource.findUnique({ where: { id } });
    if (!resource) throw new NotFoundException('Resource not found');
    return resource;
  }

  async updateProgress(userId: string, dto: UpdateResourceProgressDto) {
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

  async getUserProgress(userId: string) {
    return this.prisma.resourceProgress.findMany({
      where: { userId },
      include: { resource: true },
    });
  }
}
