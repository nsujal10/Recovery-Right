import { PrismaService } from '../../prisma/prisma.service';
import { CreateMentalLogDto } from './dto/mental.dto';
export declare class MentalService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateMentalLogDto): Promise<{
        symptoms: {
            id: string;
            name: string;
            logId: string;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        notes: string | null;
        moodScore: number;
    }>;
    getAll(userId: string): Promise<({
        symptoms: {
            id: string;
            name: string;
            logId: string;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        notes: string | null;
        moodScore: number;
    })[]>;
    getOne(userId: string, id: string): Promise<{
        symptoms: {
            id: string;
            name: string;
            logId: string;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        notes: string | null;
        moodScore: number;
    }>;
}
