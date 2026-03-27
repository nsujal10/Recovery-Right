import { PrismaService } from '../../prisma/prisma.service';
import { CreateGoalDto, UpdateGoalDto, CreateMilestoneDto, UpdateMilestoneDto } from './dto/goal.dto';
export declare class GoalsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateGoalDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        completed: boolean;
        targetDate: Date | null;
    }>;
    getAll(userId: string): Promise<({
        milestones: {
            id: string;
            title: string;
            completed: boolean;
            goalId: string;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        completed: boolean;
        targetDate: Date | null;
    })[]>;
    update(userId: string, id: string, dto: UpdateGoalDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        completed: boolean;
        targetDate: Date | null;
    }>;
    delete(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        completed: boolean;
        targetDate: Date | null;
    }>;
    addMilestone(goalId: string, userId: string, dto: CreateMilestoneDto): Promise<{
        id: string;
        title: string;
        completed: boolean;
        goalId: string;
    }>;
    updateMilestone(milestoneId: string, userId: string, dto: UpdateMilestoneDto): Promise<{
        id: string;
        title: string;
        completed: boolean;
        goalId: string;
    }>;
}
