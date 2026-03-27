import { PrismaService } from '../../prisma/prisma.service';
import { ChatDto } from './dto/ai.dto';
export declare class AiService {
    private prisma;
    constructor(prisma: PrismaService);
    chat(userId: string, dto: ChatDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        message: string;
        response: string;
    }>;
    getHistory(userId: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        message: string;
        response: string;
    }[]>;
}
