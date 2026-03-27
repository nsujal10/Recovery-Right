import { RecoveryService } from './recovery.service';
import { UpdateTaskProgressDto } from './dto/recovery.dto';
export declare class RecoveryController {
    private readonly recoveryService;
    constructor(recoveryService: RecoveryService);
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
    updateProgress(userId: string, dto: UpdateTaskProgressDto): Promise<{
        id: string;
        userId: string;
        taskId: string;
        completed: boolean;
        completedAt: Date | null;
    }>;
    patchProgress(userId: string, taskId: string, completed: boolean): Promise<{
        id: string;
        userId: string;
        taskId: string;
        completed: boolean;
        completedAt: Date | null;
    }>;
}
