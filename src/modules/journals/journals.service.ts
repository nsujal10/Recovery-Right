import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateJournalDto } from './dto/journal.dto';

@Injectable()
export class JournalsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateJournalDto) {
    return this.prisma.journal.create({
      data: {
        ...dto,
        userId,
      },
    });
  }

  async getAll(userId: string) {
    return this.prisma.journal.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOne(userId: string, id: string) {
    const journal = await this.prisma.journal.findUnique({ where: { id } });
    if (!journal || journal.userId !== userId) throw new NotFoundException('Journal not found');
    return journal;
  }

  async delete(userId: string, id: string) {
    const journal = await this.prisma.journal.findUnique({ where: { id } });
    if (!journal || journal.userId !== userId) throw new NotFoundException('Journal not found');
    return this.prisma.journal.delete({ where: { id } });
  }
}
