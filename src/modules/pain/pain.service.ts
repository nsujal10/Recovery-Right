import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePainLogDto } from './dto/pain.dto';

@Injectable()
export class PainService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreatePainLogDto) {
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

  async getAll(userId: string) {
    return this.prisma.painLog.findMany({
      where: { userId },
      include: {
        areas: true,
        symptoms: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOne(userId: string, id: string) {
    const log = await this.prisma.painLog.findUnique({
      where: { id },
      include: {
        areas: true,
        symptoms: true,
      },
    });

    if (!log || log.userId !== userId) {
      throw new NotFoundException('Pain log not found');
    }

    return log;
  }
}
