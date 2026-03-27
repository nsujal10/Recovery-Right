import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMentalLogDto } from './dto/mental.dto';

@Injectable()
export class MentalService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateMentalLogDto) {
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

  async getAll(userId: string) {
    return this.prisma.mentalLog.findMany({
      where: { userId },
      include: {
        symptoms: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOne(userId: string, id: string) {
    const log = await this.prisma.mentalLog.findUnique({
      where: { id },
      include: {
        symptoms: true,
      },
    });

    if (!log || log.userId !== userId) {
      throw new NotFoundException('Mental log not found');
    }

    return log;
  }
}
