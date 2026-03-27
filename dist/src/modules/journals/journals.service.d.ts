import { PrismaService } from '../../prisma/prisma.service';
import { CreateJournalDto } from './dto/journal.dto';
export declare class JournalsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateJournalDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
    getAll(userId: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }[]>;
    getOne(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
    delete(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
}
