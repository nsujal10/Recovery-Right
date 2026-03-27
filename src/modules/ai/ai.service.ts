import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ChatDto } from './dto/ai.dto';

@Injectable()
export class AiService {
  constructor(private prisma: PrismaService) {}

  async chat(userId: string, dto: ChatDto) {
    // Placeholder for AI logic (OpenAI/Gemini)
    const aiResponse = `This is a sample AI response to: "${dto.message}". In a production environment, this would integrate with a real LLM.`;

    return this.prisma.aiConversation.create({
      data: {
        userId,
        message: dto.message,
        response: aiResponse,
      },
    });
  }

  async getHistory(userId: string) {
    return this.prisma.aiConversation.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}
