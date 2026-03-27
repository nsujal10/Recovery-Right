import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCheckinDto } from './dto/checkin.dto';

@Injectable()
export class CheckinsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateCheckinDto) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await this.prisma.dailyCheckin.findUnique({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
    });

    if (existing) {
      throw new ConflictException('You have already checked in today');
    }

    return this.prisma.dailyCheckin.create({
      data: {
        ...dto,
        userId,
        date: today,
      },
    });
  }

  async getAll(userId: string) {
    return this.prisma.dailyCheckin.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });
  }

  async getToday(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.prisma.dailyCheckin.findUnique({
      where: {
        userId_date: {
          userId,
          date: today,
        },
      },
    });
  }

  async getStreak(userId: string) {
    const checkins = await this.prisma.dailyCheckin.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
      select: { date: true },
    });

    if (checkins.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let lastDate = new Date(checkins[0].date);
    
    // If the last check-in was not today or yesterday, streak is 0 (unless we only count if they checked in today)
    const diff = (today.getTime() - lastDate.getTime()) / (1000 * 3600 * 24);
    if (diff > 1) return 0;

    streak = 1;
    for (let i = 1; i < checkins.length; i++) {
        const currentDate = new Date(checkins[i].date);
        const prevDate = new Date(checkins[i-1].date);
        const dayDiff = (prevDate.getTime() - currentDate.getTime()) / (1000 * 3600 * 24);
        
        if (dayDiff === 1) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
  }
}
