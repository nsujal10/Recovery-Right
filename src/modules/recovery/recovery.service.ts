import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateTaskProgressDto } from './dto/recovery.dto';

@Injectable()
export class RecoveryService {
  constructor(private prisma: PrismaService) {}

  async getPlans() {
    return this.prisma.recoveryPlan.findMany({
      include: { tasks: true },
    });
  }

  async getPlan(id: string) {
    const plan = await this.prisma.recoveryPlan.findUnique({
      where: { id },
      include: { tasks: true },
    });
    if (!plan) throw new NotFoundException('Plan not found');
    return plan;
  }

  async updateProgress(userId: string, dto: UpdateTaskProgressDto) {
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

  async getUserProgress(userId: string) {
    return this.prisma.userRecoveryProgress.findMany({
      where: { userId },
      include: { task: true },
    });
  }
}
