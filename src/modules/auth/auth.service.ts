import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async getMe(userId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: {
        settings: true,
      },
    });

    if (!profile) {
      // Profile is created by DB trigger in production, 
      // but for this demo, we can auto-create if missing.
      return this.prisma.profile.create({
        data: {
          userId,
          settings: {
            create: {},
          },
        },
        include: {
          settings: true,
        },
      });
    }

    return profile;
  }
}
