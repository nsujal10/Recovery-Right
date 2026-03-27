import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGoalDto, UpdateGoalDto, CreateMilestoneDto, UpdateMilestoneDto } from './dto/goal.dto';

@Injectable()
export class GoalsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateGoalDto) {
    return this.prisma.goal.create({
      data: {
        ...dto,
        userId,
        targetDate: dto.targetDate ? new Date(dto.targetDate) : null,
      },
    });
  }

  async getAll(userId: string) {
    return this.prisma.goal.findMany({
      where: { userId },
      include: { milestones: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(userId: string, id: string, dto: UpdateGoalDto) {
    const goal = await this.prisma.goal.findUnique({ where: { id } });
    if (!goal || goal.userId !== userId) throw new NotFoundException('Goal not found');

    return this.prisma.goal.update({
      where: { id },
      data: {
        ...dto,
        targetDate: dto.targetDate ? new Date(dto.targetDate) : undefined,
      },
    });
  }

  async delete(userId: string, id: string) {
    const goal = await this.prisma.goal.findUnique({ where: { id } });
    if (!goal || goal.userId !== userId) throw new NotFoundException('Goal not found');

    return this.prisma.goal.delete({ where: { id } });
  }

  async addMilestone(goalId: string, userId: string, dto: CreateMilestoneDto) {
    const goal = await this.prisma.goal.findUnique({ where: { id: goalId } });
    if (!goal || goal.userId !== userId) throw new NotFoundException('Goal not found');

    return this.prisma.goalMilestone.create({
      data: {
        ...dto,
        goalId,
      },
    });
  }

  async updateMilestone(milestoneId: string, userId: string, dto: UpdateMilestoneDto) {
    const milestone = await this.prisma.goalMilestone.findFirst({
      where: { id: milestoneId, goal: { userId } },
    });
    if (!milestone) throw new NotFoundException('Milestone not found');

    return this.prisma.goalMilestone.update({
      where: { id: milestoneId },
      data: dto,
    });
  }
}
