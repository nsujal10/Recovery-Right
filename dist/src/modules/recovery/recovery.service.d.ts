import { PrismaService } from '../../prisma/prisma.service';
import { UpdateTaskProgressDto } from './dto/recovery.dto';
export declare class RecoveryService {
    private prisma;
    constructor(prisma: PrismaService);
    getPlans(): Promise<({
        tasks: {
            id: string;
            description: string | null;
            title: string;
            planId: string;
            order: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        description: string | null;
        title: string;
    })[]>;
    getPlan(id: string): Promise<{
        tasks: {
            id: string;
            description: string | null;
            title: string;
            planId: string;
            order: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        description: string | null;
        title: string;
    }>;
    updateProgress(userId: string, dto: UpdateTaskProgressDto): Promise<{
        id: string;
        userId: string;
        taskId: string;
        completed: boolean;
        completedAt: Date | null;
    }>;
    getUserProgress(userId: string): Promise<({
        task: {
            id: string;
            description: string | null;
            title: string;
            planId: string;
            order: number;
        };
    } & {
        id: string;
        userId: string;
        taskId: string;
        completed: boolean;
        completedAt: Date | null;
    })[]>;
}
