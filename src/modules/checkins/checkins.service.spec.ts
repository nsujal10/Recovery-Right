import { Test, TestingModule } from '@nestjs/testing';
import { CheckinsService } from './checkins.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CheckinsService', () => {
  let service: CheckinsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CheckinsService,
        {
          provide: PrismaService,
          useValue: {
            dailyCheckin: {
              findUnique: jest.fn(),
              create: jest.fn(),
              findMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<CheckinsService>(CheckinsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getStreak', () => {
    it('should return 0 if no check-ins', async () => {
      jest.spyOn(prisma.dailyCheckin, 'findMany').mockResolvedValue([]);
      const streak = await service.getStreak('user-1');
      expect(streak).toBe(0);
    });

    it('should calculate streak correctly', async () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        jest.spyOn(prisma.dailyCheckin, 'findMany').mockResolvedValue([
            { date: today } as any,
            { date: yesterday } as any,
        ]);

        const streak = await service.getStreak('user-1');
        expect(streak).toBe(2);
    });
  });
});
