import { PrismaService } from '../../prisma/prisma.service';
import { CreatePainLogDto } from './dto/pain.dto';
export declare class PainService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreatePainLogDto): Promise<{
        areas: {
            id: string;
            name: string;
            logId: string;
        }[];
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
        intensity: number;
    }>;
    getAll(userId: string): Promise<({
        areas: {
            id: string;
            name: string;
            logId: string;
        }[];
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
        intensity: number;
    })[]>;
    getOne(userId: string, id: string): Promise<{
        areas: {
            id: string;
            name: string;
            logId: string;
        }[];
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
        intensity: number;
    }>;
}
